// Generated with endpoints/operation-types.ts from RingCentral's OpenAPI spec:
// one entry per operation in ringcentral-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { ringcentralSchemaEntry } from './openapi-schema';
import { createRingCentralOperation as op } from './operations';

export const ringcentralEndpointsNested = {
	account: {
		get: op('account.get'),
		getBusinessAddress: op('account.getBusinessAddress'),
		getBusinessHours: op('account.getBusinessHours'),
		getForwardAllCalls: op('account.getForwardAllCalls'),
		getPhoneNumber: op('account.getPhoneNumber'),
		getProvisioningInfo: op('account.getProvisioningInfo'),
		getServiceInfo: op('account.getServiceInfo'),
		listPhoneNumbers: op('account.listPhoneNumbers'),
		sendActivationEmail: op('account.sendActivationEmail'),
		sendWelcomeEmail: op('account.sendWelcomeEmail'),
		updateBusinessAddress: op('account.updateBusinessAddress'),
		updateBusinessHours: op('account.updateBusinessHours'),
		updateForwardAllCalls: op('account.updateForwardAllCalls'),
	},
	adaptiveCards: {
		create: op('adaptiveCards.create'),
		delete: op('adaptiveCards.delete'),
		get: op('adaptiveCards.get'),
		update: op('adaptiveCards.update'),
	},
	ai: {
		analyzeInteraction: op('ai.analyzeInteraction'),
		diarize: op('ai.diarize'),
		getJob: op('ai.getJob'),
		identifySpeakers: op('ai.identifySpeakers'),
		punctuate: op('ai.punctuate'),
		summarize: op('ai.summarize'),
		transcribe: op('ai.transcribe'),
	},
	analytics: {
		aggregateCalls: op('analytics.aggregateCalls'),
		callsTimeline: op('analytics.callsTimeline'),
	},
	answeringRules: {
		create: op('answeringRules.create'),
		delete: op('answeringRules.delete'),
		get: op('answeringRules.get'),
		list: op('answeringRules.list'),
		update: op('answeringRules.update'),
	},
	apiInfo: {
		getVersion: op('apiInfo.getVersion'),
		listVersions: op('apiInfo.listVersions'),
	},
	auditTrail: {
		search: op('auditTrail.search'),
	},
	callLog: {
		deleteMany: op('callLog.deleteMany'),
		get: op('callLog.get'),
		list: op('callLog.list'),
		listActive: op('callLog.listActive'),
		sync: op('callLog.sync'),
	},
	callMonitoringGroups: {
		assignMembers: op('callMonitoringGroups.assignMembers'),
		create: op('callMonitoringGroups.create'),
		delete: op('callMonitoringGroups.delete'),
		list: op('callMonitoringGroups.list'),
		listMembers: op('callMonitoringGroups.listMembers'),
		update: op('callMonitoringGroups.update'),
	},
	callParties: {
		answer: op('callParties.answer'),
		bridge: op('callParties.bridge'),
		delete: op('callParties.delete'),
		flip: op('callParties.flip'),
		forward: op('callParties.forward'),
		get: op('callParties.get'),
		hold: op('callParties.hold'),
		ignore: op('callParties.ignore'),
		park: op('callParties.park'),
		pickup: op('callParties.pickup'),
		reject: op('callParties.reject'),
		reply: op('callParties.reply'),
		startRecording: op('callParties.startRecording'),
		supervise: op('callParties.supervise'),
		transfer: op('callParties.transfer'),
		unhold: op('callParties.unhold'),
		update: op('callParties.update'),
		updateRecording: op('callParties.updateRecording'),
	},
	callQueues: {
		assignMembers: op('callQueues.assignMembers'),
		get: op('callQueues.get'),
		getOverflowSettings: op('callQueues.getOverflowSettings'),
		getPresence: op('callQueues.getPresence'),
		list: op('callQueues.list'),
		listMembers: op('callQueues.listMembers'),
		update: op('callQueues.update'),
		updateForUser: op('callQueues.updateForUser'),
		updateOverflowSettings: op('callQueues.updateOverflowSettings'),
		updatePresence: op('callQueues.updatePresence'),
	},
	callRecordingSettings: {
		deleteAllCustomGreetings: op(
			'callRecordingSettings.deleteAllCustomGreetings',
		),
		deleteCustomGreeting: op('callRecordingSettings.deleteCustomGreeting'),
		get: op('callRecordingSettings.get'),
		listCustomGreetings: op('callRecordingSettings.listCustomGreetings'),
		listExtensions: op('callRecordingSettings.listExtensions'),
		update: op('callRecordingSettings.update'),
		updateExtensions: op('callRecordingSettings.updateExtensions'),
	},
	callRecordings: {
		deleteMany: op('callRecordings.deleteMany'),
		download: op('callRecordings.download'),
		get: op('callRecordings.get'),
	},
	callerBlocking: {
		addNumber: op('callerBlocking.addNumber'),
		deleteNumber: op('callerBlocking.deleteNumber'),
		get: op('callerBlocking.get'),
		getNumber: op('callerBlocking.getNumber'),
		listNumbers: op('callerBlocking.listNumbers'),
		update: op('callerBlocking.update'),
		updateNumber: op('callerBlocking.updateNumber'),
	},
	calls: {
		bringIn: op('calls.bringIn'),
		callOut: op('calls.callOut'),
		drop: op('calls.drop'),
		get: op('calls.get'),
		startConference: op('calls.startConference'),
		supervise: op('calls.supervise'),
	},
	chats: {
		favorite: op('chats.favorite'),
		get: op('chats.get'),
		list: op('chats.list'),
		listFavorites: op('chats.listFavorites'),
		listRecent: op('chats.listRecent'),
		unfavorite: op('chats.unfavorite'),
	},
	companyAnsweringRules: {
		create: op('companyAnsweringRules.create'),
		delete: op('companyAnsweringRules.delete'),
		get: op('companyAnsweringRules.get'),
		list: op('companyAnsweringRules.list'),
		update: op('companyAnsweringRules.update'),
	},
	companyCallLog: {
		get: op('companyCallLog.get'),
		list: op('companyCallLog.list'),
		listActive: op('companyCallLog.listActive'),
		sync: op('companyCallLog.sync'),
	},
	companyGreetings: {
		download: op('companyGreetings.download'),
		upload: op('companyGreetings.upload'),
	},
	companySmsTemplates: {
		create: op('companySmsTemplates.create'),
		delete: op('companySmsTemplates.delete'),
		get: op('companySmsTemplates.get'),
		list: op('companySmsTemplates.list'),
		update: op('companySmsTemplates.update'),
	},
	complianceExports: {
		create: op('complianceExports.create'),
		get: op('complianceExports.get'),
		list: op('complianceExports.list'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		getUploadTask: op('contacts.getUploadTask'),
		list: op('contacts.list'),
		patch: op('contacts.patch'),
		sync: op('contacts.sync'),
		update: op('contacts.update'),
		uploadMany: op('contacts.uploadMany'),
	},
	conversations: {
		create: op('conversations.create'),
		get: op('conversations.get'),
		list: op('conversations.list'),
	},
	customFields: {
		create: op('customFields.create'),
		delete: op('customFields.delete'),
		list: op('customFields.list'),
		update: op('customFields.update'),
	},
	deviceInventory: {
		add: op('deviceInventory.add'),
		deleteMany: op('deviceInventory.deleteMany'),
	},
	devices: {
		addMany: op('devices.addMany'),
		delete: op('devices.delete'),
		get: op('devices.get'),
		getSipInfo: op('devices.getSipInfo'),
		listForExtension: op('devices.listForExtension'),
		registerSip: op('devices.registerSip'),
		replace: op('devices.replace'),
		update: op('devices.update'),
		updateEmergency: op('devices.updateEmergency'),
	},
	dictionary: {
		getCountry: op('dictionary.getCountry'),
		getLanguage: op('dictionary.getLanguage'),
		getState: op('dictionary.getState'),
		getTimezone: op('dictionary.getTimezone'),
		listContractedCountries: op('dictionary.listContractedCountries'),
		listCountries: op('dictionary.listCountries'),
		listDomesticCountries: op('dictionary.listDomesticCountries'),
		listLanguages: op('dictionary.listLanguages'),
		listLocations: op('dictionary.listLocations'),
		listStates: op('dictionary.listStates'),
		listTimezones: op('dictionary.listTimezones'),
	},
	directory: {
		get: op('directory.get'),
		getFederation: op('directory.getFederation'),
		list: op('directory.list'),
		search: op('directory.search'),
	},
	emergencyLocations: {
		create: op('emergencyLocations.create'),
		delete: op('emergencyLocations.delete'),
		get: op('emergencyLocations.get'),
		list: op('emergencyLocations.list'),
		update: op('emergencyLocations.update'),
	},
	events: {
		create: op('events.create'),
		createForGroup: op('events.createForGroup'),
		delete: op('events.delete'),
		get: op('events.get'),
		list: op('events.list'),
		listForGroup: op('events.listForGroup'),
		update: op('events.update'),
	},
	extensions: {
		create: op('extensions.create'),
		deleteMany: op('extensions.deleteMany'),
		get: op('extensions.get'),
		getBusinessHours: op('extensions.getBusinessHours'),
		getCallerId: op('extensions.getCallerId'),
		getConferencing: op('extensions.getConferencing'),
		getNotificationSettings: op('extensions.getNotificationSettings'),
		getUpdateTask: op('extensions.getUpdateTask'),
		getVideoConfiguration: op('extensions.getVideoConfiguration'),
		list: op('extensions.list'),
		listFeatures: op('extensions.listFeatures'),
		listGrants: op('extensions.listGrants'),
		listPhoneNumbers: op('extensions.listPhoneNumbers'),
		provisionUsers: op('extensions.provisionUsers'),
		update: op('extensions.update'),
		updateBusinessHours: op('extensions.updateBusinessHours'),
		updateCallerId: op('extensions.updateCallerId'),
		updateConferencing: op('extensions.updateConferencing'),
		updateMany: op('extensions.updateMany'),
		updateNotificationSettings: op('extensions.updateNotificationSettings'),
	},
	favoriteContacts: {
		list: op('favoriteContacts.list'),
		replace: op('favoriteContacts.replace'),
	},
	fax: {
		listCoverPages: op('fax.listCoverPages'),
		send: op('fax.send'),
	},
	files: {
		upload: op('files.upload'),
	},
	forwardingNumbers: {
		create: op('forwardingNumbers.create'),
		delete: op('forwardingNumbers.delete'),
		deleteMany: op('forwardingNumbers.deleteMany'),
		get: op('forwardingNumbers.get'),
		list: op('forwardingNumbers.list'),
		update: op('forwardingNumbers.update'),
	},
	highVolumeSms: {
		getBatch: op('highVolumeSms.getBatch'),
		getMessage: op('highVolumeSms.getMessage'),
		getStatuses: op('highVolumeSms.getStatuses'),
		listBatches: op('highVolumeSms.listBatches'),
		listMessages: op('highVolumeSms.listMessages'),
		listOptOuts: op('highVolumeSms.listOptOuts'),
		sendBatch: op('highVolumeSms.sendBatch'),
		updateOptOuts: op('highVolumeSms.updateOptOuts'),
	},
	incomingWebhooks: {
		activate: op('incomingWebhooks.activate'),
		create: op('incomingWebhooks.create'),
		delete: op('incomingWebhooks.delete'),
		get: op('incomingWebhooks.get'),
		list: op('incomingWebhooks.list'),
		listForGroup: op('incomingWebhooks.listForGroup'),
		suspend: op('incomingWebhooks.suspend'),
	},
	ivrMenus: {
		create: op('ivrMenus.create'),
		get: op('ivrMenus.get'),
		list: op('ivrMenus.list'),
		update: op('ivrMenus.update'),
	},
	ivrPrompts: {
		delete: op('ivrPrompts.delete'),
		download: op('ivrPrompts.download'),
		get: op('ivrPrompts.get'),
		list: op('ivrPrompts.list'),
		update: op('ivrPrompts.update'),
		upload: op('ivrPrompts.upload'),
	},
	locationUpdates: {
		assignDevices: op('locationUpdates.assignDevices'),
		assignUsers: op('locationUpdates.assignUsers'),
		getTask: op('locationUpdates.getTask'),
		listDevices: op('locationUpdates.listDevices'),
		listUsers: op('locationUpdates.listUsers'),
	},
	messageExports: {
		create: op('messageExports.create'),
		get: op('messageExports.get'),
		getArchive: op('messageExports.getArchive'),
	},
	messageStoreSettings: {
		get: op('messageStoreSettings.get'),
		update: op('messageStoreSettings.update'),
	},
	messages: {
		delete: op('messages.delete'),
		deleteMany: op('messages.deleteMany'),
		downloadAttachment: op('messages.downloadAttachment'),
		get: op('messages.get'),
		list: op('messages.list'),
		patch: op('messages.patch'),
		sync: op('messages.sync'),
		update: op('messages.update'),
	},
	networks: {
		create: op('networks.create'),
		delete: op('networks.delete'),
		get: op('networks.get'),
		list: op('networks.list'),
		update: op('networks.update'),
	},
	notes: {
		create: op('notes.create'),
		delete: op('notes.delete'),
		get: op('notes.get'),
		list: op('notes.list'),
		lock: op('notes.lock'),
		publish: op('notes.publish'),
		unlock: op('notes.unlock'),
		update: op('notes.update'),
	},
	pagerMessages: {
		send: op('pagerMessages.send'),
	},
	pagingGroups: {
		assignMembers: op('pagingGroups.assignMembers'),
		listDevices: op('pagingGroups.listDevices'),
		listUsers: op('pagingGroups.listUsers'),
	},
	permissions: {
		check: op('permissions.check'),
		get: op('permissions.get'),
		getCategory: op('permissions.getCategory'),
		getProfile: op('permissions.getProfile'),
		list: op('permissions.list'),
		listCategories: op('permissions.listCategories'),
	},
	phoneNumbers: {
		addMany: op('phoneNumbers.addMany'),
		assign: op('phoneNumbers.assign'),
		deleteMany: op('phoneNumbers.deleteMany'),
		getAddTask: op('phoneNumbers.getAddTask'),
		list: op('phoneNumbers.list'),
		parse: op('phoneNumbers.parse'),
		replace: op('phoneNumbers.replace'),
	},
	posts: {
		create: op('posts.create'),
		delete: op('posts.delete'),
		get: op('posts.get'),
		list: op('posts.list'),
		update: op('posts.update'),
	},
	presence: {
		get: op('presence.get'),
		getUnified: op('presence.getUnified'),
		listCallQueues: op('presence.listCallQueues'),
		listCompany: op('presence.listCompany'),
		update: op('presence.update'),
		updateCallQueues: op('presence.updateCallQueues'),
		updateUnified: op('presence.updateUnified'),
	},
	profileImage: {
		delete: op('profileImage.delete'),
		download: op('profileImage.download'),
		downloadScaled: op('profileImage.downloadScaled'),
		update: op('profileImage.update'),
		upload: op('profileImage.upload'),
	},
	ringOut: {
		call: op('ringOut.call'),
		cancel: op('ringOut.cancel'),
		get: op('ringOut.get'),
	},
	roles: {
		assignDefaultToUser: op('roles.assignDefaultToUser'),
		assignMany: op('roles.assignMany'),
		create: op('roles.create'),
		delete: op('roles.delete'),
		get: op('roles.get'),
		getDefault: op('roles.getDefault'),
		getStandard: op('roles.getStandard'),
		list: op('roles.list'),
		listAssignable: op('roles.listAssignable'),
		listAssigned: op('roles.listAssigned'),
		listForUser: op('roles.listForUser'),
		listStandard: op('roles.listStandard'),
		setDefault: op('roles.setDefault'),
		update: op('roles.update'),
		updateForUser: op('roles.updateForUser'),
	},
	scim: {
		getProviderConfig: op('scim.getProviderConfig'),
		getResourceType: op('scim.getResourceType'),
		getSchema: op('scim.getSchema'),
		listResourceTypes: op('scim.listResourceTypes'),
		listSchemas: op('scim.listSchemas'),
	},
	scimUsers: {
		create: op('scimUsers.create'),
		delete: op('scimUsers.delete'),
		get: op('scimUsers.get'),
		list: op('scimUsers.list'),
		patch: op('scimUsers.patch'),
		replace: op('scimUsers.replace'),
		search: op('scimUsers.search'),
	},
	sites: {
		assignMembers: op('sites.assignMembers'),
		create: op('sites.create'),
		delete: op('sites.delete'),
		get: op('sites.get'),
		getIvrSettings: op('sites.getIvrSettings'),
		list: op('sites.list'),
		listAdministered: op('sites.listAdministered'),
		listMembers: op('sites.listMembers'),
		update: op('sites.update'),
		updateAdministered: op('sites.updateAdministered'),
		updateIvrSettings: op('sites.updateIvrSettings'),
	},
	sms: {
		send: op('sms.send'),
		sendMms: op('sms.sendMms'),
	},
	smsTemplates: {
		create: op('smsTemplates.create'),
		delete: op('smsTemplates.delete'),
		get: op('smsTemplates.get'),
		list: op('smsTemplates.list'),
		update: op('smsTemplates.update'),
	},
	socialContents: {
		create: op('socialContents.create'),
		get: op('socialContents.get'),
		list: op('socialContents.list'),
	},
	socialIdentities: {
		get: op('socialIdentities.get'),
		list: op('socialIdentities.list'),
	},
	speakerEnrollments: {
		create: op('speakerEnrollments.create'),
		delete: op('speakerEnrollments.delete'),
		get: op('speakerEnrollments.get'),
		list: op('speakerEnrollments.list'),
		update: op('speakerEnrollments.update'),
	},
	standardGreetings: {
		get: op('standardGreetings.get'),
		list: op('standardGreetings.list'),
	},
	subscriptions: {
		create: op('subscriptions.create'),
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		renew: op('subscriptions.renew'),
		update: op('subscriptions.update'),
	},
	switches: {
		create: op('switches.create'),
		createMany: op('switches.createMany'),
		delete: op('switches.delete'),
		get: op('switches.get'),
		list: op('switches.list'),
		update: op('switches.update'),
		updateMany: op('switches.updateMany'),
		validateMany: op('switches.validateMany'),
	},
	tasks: {
		complete: op('tasks.complete'),
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
	teamMessaging: {
		getCompany: op('teamMessaging.getCompany'),
		getPerson: op('teamMessaging.getPerson'),
	},
	teams: {
		addMembers: op('teams.addMembers'),
		archive: op('teams.archive'),
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		getEveryone: op('teams.getEveryone'),
		join: op('teams.join'),
		leave: op('teams.leave'),
		list: op('teams.list'),
		removeMembers: op('teams.removeMembers'),
		unarchive: op('teams.unarchive'),
		update: op('teams.update'),
		updateEveryone: op('teams.updateEveryone'),
	},
	userEmergencyLocations: {
		create: op('userEmergencyLocations.create'),
		delete: op('userEmergencyLocations.delete'),
		get: op('userEmergencyLocations.get'),
		list: op('userEmergencyLocations.list'),
		update: op('userEmergencyLocations.update'),
	},
	userGreetings: {
		download: op('userGreetings.download'),
		get: op('userGreetings.get'),
		upload: op('userGreetings.upload'),
	},
	userTemplates: {
		get: op('userTemplates.get'),
		list: op('userTemplates.list'),
	},
	videoBridges: {
		create: op('videoBridges.create'),
		delete: op('videoBridges.delete'),
		get: op('videoBridges.get'),
		getByPstnPin: op('videoBridges.getByPstnPin'),
		getByWebPin: op('videoBridges.getByWebPin'),
		getDefault: op('videoBridges.getDefault'),
		update: op('videoBridges.update'),
	},
	videoDelegators: {
		list: op('videoDelegators.list'),
	},
	videoMeetings: {
		get: op('videoMeetings.get'),
		list: op('videoMeetings.list'),
	},
	videoRecordings: {
		list: op('videoRecordings.list'),
		listCompany: op('videoRecordings.listCompany'),
	},
	webinarHistory: {
		getInvitee: op('webinarHistory.getInvitee'),
		getOwnParticipation: op('webinarHistory.getOwnParticipation'),
		getSession: op('webinarHistory.getSession'),
		getWebinar: op('webinarHistory.getWebinar'),
		listCompanySessions: op('webinarHistory.listCompanySessions'),
		listInvitees: op('webinarHistory.listInvitees'),
		listParticipants: op('webinarHistory.listParticipants'),
		listSessions: op('webinarHistory.listSessions'),
	},
	webinarInvitees: {
		delete: op('webinarInvitees.delete'),
		get: op('webinarInvitees.get'),
		list: op('webinarInvitees.list'),
		update: op('webinarInvitees.update'),
		updateMany: op('webinarInvitees.updateMany'),
	},
	webinarRecordings: {
		get: op('webinarRecordings.get'),
		getCompany: op('webinarRecordings.getCompany'),
		getDownloadLink: op('webinarRecordings.getDownloadLink'),
		list: op('webinarRecordings.list'),
		listCompany: op('webinarRecordings.listCompany'),
	},
	webinarRegistrants: {
		create: op('webinarRegistrants.create'),
		delete: op('webinarRegistrants.delete'),
		get: op('webinarRegistrants.get'),
		list: op('webinarRegistrants.list'),
	},
	webinarRegistration: {
		getSession: op('webinarRegistration.getSession'),
		updateSession: op('webinarRegistration.updateSession'),
	},
	webinarSessions: {
		create: op('webinarSessions.create'),
		delete: op('webinarSessions.delete'),
		get: op('webinarSessions.get'),
		list: op('webinarSessions.list'),
		listCompany: op('webinarSessions.listCompany'),
		update: op('webinarSessions.update'),
	},
	webinarSubscriptions: {
		create: op('webinarSubscriptions.create'),
		delete: op('webinarSubscriptions.delete'),
		get: op('webinarSubscriptions.get'),
		list: op('webinarSubscriptions.list'),
		renew: op('webinarSubscriptions.renew'),
		update: op('webinarSubscriptions.update'),
	},
	webinars: {
		create: op('webinars.create'),
		delete: op('webinars.delete'),
		get: op('webinars.get'),
		list: op('webinars.list'),
		update: op('webinars.update'),
	},
	wirelessPoints: {
		create: op('wirelessPoints.create'),
		createMany: op('wirelessPoints.createMany'),
		delete: op('wirelessPoints.delete'),
		get: op('wirelessPoints.get'),
		list: op('wirelessPoints.list'),
		update: op('wirelessPoints.update'),
		updateMany: op('wirelessPoints.updateMany'),
		validateMany: op('wirelessPoints.validateMany'),
	},
} as const;

export const ringcentralEndpointSchemas = {
	'account.get': ringcentralSchemaEntry('account.get'),
	'account.getBusinessAddress': ringcentralSchemaEntry(
		'account.getBusinessAddress',
	),
	'account.getBusinessHours': ringcentralSchemaEntry(
		'account.getBusinessHours',
	),
	'account.getForwardAllCalls': ringcentralSchemaEntry(
		'account.getForwardAllCalls',
	),
	'account.getPhoneNumber': ringcentralSchemaEntry('account.getPhoneNumber'),
	'account.getProvisioningInfo': ringcentralSchemaEntry(
		'account.getProvisioningInfo',
	),
	'account.getServiceInfo': ringcentralSchemaEntry('account.getServiceInfo'),
	'account.listPhoneNumbers': ringcentralSchemaEntry(
		'account.listPhoneNumbers',
	),
	'account.sendActivationEmail': ringcentralSchemaEntry(
		'account.sendActivationEmail',
	),
	'account.sendWelcomeEmail': ringcentralSchemaEntry(
		'account.sendWelcomeEmail',
	),
	'account.updateBusinessAddress': ringcentralSchemaEntry(
		'account.updateBusinessAddress',
	),
	'account.updateBusinessHours': ringcentralSchemaEntry(
		'account.updateBusinessHours',
	),
	'account.updateForwardAllCalls': ringcentralSchemaEntry(
		'account.updateForwardAllCalls',
	),
	'adaptiveCards.create': ringcentralSchemaEntry('adaptiveCards.create'),
	'adaptiveCards.delete': ringcentralSchemaEntry('adaptiveCards.delete'),
	'adaptiveCards.get': ringcentralSchemaEntry('adaptiveCards.get'),
	'adaptiveCards.update': ringcentralSchemaEntry('adaptiveCards.update'),
	'ai.analyzeInteraction': ringcentralSchemaEntry('ai.analyzeInteraction'),
	'ai.diarize': ringcentralSchemaEntry('ai.diarize'),
	'ai.getJob': ringcentralSchemaEntry('ai.getJob'),
	'ai.identifySpeakers': ringcentralSchemaEntry('ai.identifySpeakers'),
	'ai.punctuate': ringcentralSchemaEntry('ai.punctuate'),
	'ai.summarize': ringcentralSchemaEntry('ai.summarize'),
	'ai.transcribe': ringcentralSchemaEntry('ai.transcribe'),
	'analytics.aggregateCalls': ringcentralSchemaEntry(
		'analytics.aggregateCalls',
	),
	'analytics.callsTimeline': ringcentralSchemaEntry('analytics.callsTimeline'),
	'answeringRules.create': ringcentralSchemaEntry('answeringRules.create'),
	'answeringRules.delete': ringcentralSchemaEntry('answeringRules.delete'),
	'answeringRules.get': ringcentralSchemaEntry('answeringRules.get'),
	'answeringRules.list': ringcentralSchemaEntry('answeringRules.list'),
	'answeringRules.update': ringcentralSchemaEntry('answeringRules.update'),
	'apiInfo.getVersion': ringcentralSchemaEntry('apiInfo.getVersion'),
	'apiInfo.listVersions': ringcentralSchemaEntry('apiInfo.listVersions'),
	'auditTrail.search': ringcentralSchemaEntry('auditTrail.search'),
	'callLog.deleteMany': ringcentralSchemaEntry('callLog.deleteMany'),
	'callLog.get': ringcentralSchemaEntry('callLog.get'),
	'callLog.list': ringcentralSchemaEntry('callLog.list'),
	'callLog.listActive': ringcentralSchemaEntry('callLog.listActive'),
	'callLog.sync': ringcentralSchemaEntry('callLog.sync'),
	'callMonitoringGroups.assignMembers': ringcentralSchemaEntry(
		'callMonitoringGroups.assignMembers',
	),
	'callMonitoringGroups.create': ringcentralSchemaEntry(
		'callMonitoringGroups.create',
	),
	'callMonitoringGroups.delete': ringcentralSchemaEntry(
		'callMonitoringGroups.delete',
	),
	'callMonitoringGroups.list': ringcentralSchemaEntry(
		'callMonitoringGroups.list',
	),
	'callMonitoringGroups.listMembers': ringcentralSchemaEntry(
		'callMonitoringGroups.listMembers',
	),
	'callMonitoringGroups.update': ringcentralSchemaEntry(
		'callMonitoringGroups.update',
	),
	'callParties.answer': ringcentralSchemaEntry('callParties.answer'),
	'callParties.bridge': ringcentralSchemaEntry('callParties.bridge'),
	'callParties.delete': ringcentralSchemaEntry('callParties.delete'),
	'callParties.flip': ringcentralSchemaEntry('callParties.flip'),
	'callParties.forward': ringcentralSchemaEntry('callParties.forward'),
	'callParties.get': ringcentralSchemaEntry('callParties.get'),
	'callParties.hold': ringcentralSchemaEntry('callParties.hold'),
	'callParties.ignore': ringcentralSchemaEntry('callParties.ignore'),
	'callParties.park': ringcentralSchemaEntry('callParties.park'),
	'callParties.pickup': ringcentralSchemaEntry('callParties.pickup'),
	'callParties.reject': ringcentralSchemaEntry('callParties.reject'),
	'callParties.reply': ringcentralSchemaEntry('callParties.reply'),
	'callParties.startRecording': ringcentralSchemaEntry(
		'callParties.startRecording',
	),
	'callParties.supervise': ringcentralSchemaEntry('callParties.supervise'),
	'callParties.transfer': ringcentralSchemaEntry('callParties.transfer'),
	'callParties.unhold': ringcentralSchemaEntry('callParties.unhold'),
	'callParties.update': ringcentralSchemaEntry('callParties.update'),
	'callParties.updateRecording': ringcentralSchemaEntry(
		'callParties.updateRecording',
	),
	'callQueues.assignMembers': ringcentralSchemaEntry(
		'callQueues.assignMembers',
	),
	'callQueues.get': ringcentralSchemaEntry('callQueues.get'),
	'callQueues.getOverflowSettings': ringcentralSchemaEntry(
		'callQueues.getOverflowSettings',
	),
	'callQueues.getPresence': ringcentralSchemaEntry('callQueues.getPresence'),
	'callQueues.list': ringcentralSchemaEntry('callQueues.list'),
	'callQueues.listMembers': ringcentralSchemaEntry('callQueues.listMembers'),
	'callQueues.update': ringcentralSchemaEntry('callQueues.update'),
	'callQueues.updateForUser': ringcentralSchemaEntry(
		'callQueues.updateForUser',
	),
	'callQueues.updateOverflowSettings': ringcentralSchemaEntry(
		'callQueues.updateOverflowSettings',
	),
	'callQueues.updatePresence': ringcentralSchemaEntry(
		'callQueues.updatePresence',
	),
	'callRecordingSettings.deleteAllCustomGreetings': ringcentralSchemaEntry(
		'callRecordingSettings.deleteAllCustomGreetings',
	),
	'callRecordingSettings.deleteCustomGreeting': ringcentralSchemaEntry(
		'callRecordingSettings.deleteCustomGreeting',
	),
	'callRecordingSettings.get': ringcentralSchemaEntry(
		'callRecordingSettings.get',
	),
	'callRecordingSettings.listCustomGreetings': ringcentralSchemaEntry(
		'callRecordingSettings.listCustomGreetings',
	),
	'callRecordingSettings.listExtensions': ringcentralSchemaEntry(
		'callRecordingSettings.listExtensions',
	),
	'callRecordingSettings.update': ringcentralSchemaEntry(
		'callRecordingSettings.update',
	),
	'callRecordingSettings.updateExtensions': ringcentralSchemaEntry(
		'callRecordingSettings.updateExtensions',
	),
	'callRecordings.deleteMany': ringcentralSchemaEntry(
		'callRecordings.deleteMany',
	),
	'callRecordings.download': ringcentralSchemaEntry('callRecordings.download'),
	'callRecordings.get': ringcentralSchemaEntry('callRecordings.get'),
	'callerBlocking.addNumber': ringcentralSchemaEntry(
		'callerBlocking.addNumber',
	),
	'callerBlocking.deleteNumber': ringcentralSchemaEntry(
		'callerBlocking.deleteNumber',
	),
	'callerBlocking.get': ringcentralSchemaEntry('callerBlocking.get'),
	'callerBlocking.getNumber': ringcentralSchemaEntry(
		'callerBlocking.getNumber',
	),
	'callerBlocking.listNumbers': ringcentralSchemaEntry(
		'callerBlocking.listNumbers',
	),
	'callerBlocking.update': ringcentralSchemaEntry('callerBlocking.update'),
	'callerBlocking.updateNumber': ringcentralSchemaEntry(
		'callerBlocking.updateNumber',
	),
	'calls.bringIn': ringcentralSchemaEntry('calls.bringIn'),
	'calls.callOut': ringcentralSchemaEntry('calls.callOut'),
	'calls.drop': ringcentralSchemaEntry('calls.drop'),
	'calls.get': ringcentralSchemaEntry('calls.get'),
	'calls.startConference': ringcentralSchemaEntry('calls.startConference'),
	'calls.supervise': ringcentralSchemaEntry('calls.supervise'),
	'chats.favorite': ringcentralSchemaEntry('chats.favorite'),
	'chats.get': ringcentralSchemaEntry('chats.get'),
	'chats.list': ringcentralSchemaEntry('chats.list'),
	'chats.listFavorites': ringcentralSchemaEntry('chats.listFavorites'),
	'chats.listRecent': ringcentralSchemaEntry('chats.listRecent'),
	'chats.unfavorite': ringcentralSchemaEntry('chats.unfavorite'),
	'companyAnsweringRules.create': ringcentralSchemaEntry(
		'companyAnsweringRules.create',
	),
	'companyAnsweringRules.delete': ringcentralSchemaEntry(
		'companyAnsweringRules.delete',
	),
	'companyAnsweringRules.get': ringcentralSchemaEntry(
		'companyAnsweringRules.get',
	),
	'companyAnsweringRules.list': ringcentralSchemaEntry(
		'companyAnsweringRules.list',
	),
	'companyAnsweringRules.update': ringcentralSchemaEntry(
		'companyAnsweringRules.update',
	),
	'companyCallLog.get': ringcentralSchemaEntry('companyCallLog.get'),
	'companyCallLog.list': ringcentralSchemaEntry('companyCallLog.list'),
	'companyCallLog.listActive': ringcentralSchemaEntry(
		'companyCallLog.listActive',
	),
	'companyCallLog.sync': ringcentralSchemaEntry('companyCallLog.sync'),
	'companyGreetings.download': ringcentralSchemaEntry(
		'companyGreetings.download',
	),
	'companyGreetings.upload': ringcentralSchemaEntry('companyGreetings.upload'),
	'companySmsTemplates.create': ringcentralSchemaEntry(
		'companySmsTemplates.create',
	),
	'companySmsTemplates.delete': ringcentralSchemaEntry(
		'companySmsTemplates.delete',
	),
	'companySmsTemplates.get': ringcentralSchemaEntry('companySmsTemplates.get'),
	'companySmsTemplates.list': ringcentralSchemaEntry(
		'companySmsTemplates.list',
	),
	'companySmsTemplates.update': ringcentralSchemaEntry(
		'companySmsTemplates.update',
	),
	'complianceExports.create': ringcentralSchemaEntry(
		'complianceExports.create',
	),
	'complianceExports.get': ringcentralSchemaEntry('complianceExports.get'),
	'complianceExports.list': ringcentralSchemaEntry('complianceExports.list'),
	'contacts.create': ringcentralSchemaEntry('contacts.create'),
	'contacts.delete': ringcentralSchemaEntry('contacts.delete'),
	'contacts.get': ringcentralSchemaEntry('contacts.get'),
	'contacts.getUploadTask': ringcentralSchemaEntry('contacts.getUploadTask'),
	'contacts.list': ringcentralSchemaEntry('contacts.list'),
	'contacts.patch': ringcentralSchemaEntry('contacts.patch'),
	'contacts.sync': ringcentralSchemaEntry('contacts.sync'),
	'contacts.update': ringcentralSchemaEntry('contacts.update'),
	'contacts.uploadMany': ringcentralSchemaEntry('contacts.uploadMany'),
	'conversations.create': ringcentralSchemaEntry('conversations.create'),
	'conversations.get': ringcentralSchemaEntry('conversations.get'),
	'conversations.list': ringcentralSchemaEntry('conversations.list'),
	'customFields.create': ringcentralSchemaEntry('customFields.create'),
	'customFields.delete': ringcentralSchemaEntry('customFields.delete'),
	'customFields.list': ringcentralSchemaEntry('customFields.list'),
	'customFields.update': ringcentralSchemaEntry('customFields.update'),
	'deviceInventory.add': ringcentralSchemaEntry('deviceInventory.add'),
	'deviceInventory.deleteMany': ringcentralSchemaEntry(
		'deviceInventory.deleteMany',
	),
	'devices.addMany': ringcentralSchemaEntry('devices.addMany'),
	'devices.delete': ringcentralSchemaEntry('devices.delete'),
	'devices.get': ringcentralSchemaEntry('devices.get'),
	'devices.getSipInfo': ringcentralSchemaEntry('devices.getSipInfo'),
	'devices.listForExtension': ringcentralSchemaEntry(
		'devices.listForExtension',
	),
	'devices.registerSip': ringcentralSchemaEntry('devices.registerSip'),
	'devices.replace': ringcentralSchemaEntry('devices.replace'),
	'devices.update': ringcentralSchemaEntry('devices.update'),
	'devices.updateEmergency': ringcentralSchemaEntry('devices.updateEmergency'),
	'dictionary.getCountry': ringcentralSchemaEntry('dictionary.getCountry'),
	'dictionary.getLanguage': ringcentralSchemaEntry('dictionary.getLanguage'),
	'dictionary.getState': ringcentralSchemaEntry('dictionary.getState'),
	'dictionary.getTimezone': ringcentralSchemaEntry('dictionary.getTimezone'),
	'dictionary.listContractedCountries': ringcentralSchemaEntry(
		'dictionary.listContractedCountries',
	),
	'dictionary.listCountries': ringcentralSchemaEntry(
		'dictionary.listCountries',
	),
	'dictionary.listDomesticCountries': ringcentralSchemaEntry(
		'dictionary.listDomesticCountries',
	),
	'dictionary.listLanguages': ringcentralSchemaEntry(
		'dictionary.listLanguages',
	),
	'dictionary.listLocations': ringcentralSchemaEntry(
		'dictionary.listLocations',
	),
	'dictionary.listStates': ringcentralSchemaEntry('dictionary.listStates'),
	'dictionary.listTimezones': ringcentralSchemaEntry(
		'dictionary.listTimezones',
	),
	'directory.get': ringcentralSchemaEntry('directory.get'),
	'directory.getFederation': ringcentralSchemaEntry('directory.getFederation'),
	'directory.list': ringcentralSchemaEntry('directory.list'),
	'directory.search': ringcentralSchemaEntry('directory.search'),
	'emergencyLocations.create': ringcentralSchemaEntry(
		'emergencyLocations.create',
	),
	'emergencyLocations.delete': ringcentralSchemaEntry(
		'emergencyLocations.delete',
	),
	'emergencyLocations.get': ringcentralSchemaEntry('emergencyLocations.get'),
	'emergencyLocations.list': ringcentralSchemaEntry('emergencyLocations.list'),
	'emergencyLocations.update': ringcentralSchemaEntry(
		'emergencyLocations.update',
	),
	'events.create': ringcentralSchemaEntry('events.create'),
	'events.createForGroup': ringcentralSchemaEntry('events.createForGroup'),
	'events.delete': ringcentralSchemaEntry('events.delete'),
	'events.get': ringcentralSchemaEntry('events.get'),
	'events.list': ringcentralSchemaEntry('events.list'),
	'events.listForGroup': ringcentralSchemaEntry('events.listForGroup'),
	'events.update': ringcentralSchemaEntry('events.update'),
	'extensions.create': ringcentralSchemaEntry('extensions.create'),
	'extensions.deleteMany': ringcentralSchemaEntry('extensions.deleteMany'),
	'extensions.get': ringcentralSchemaEntry('extensions.get'),
	'extensions.getBusinessHours': ringcentralSchemaEntry(
		'extensions.getBusinessHours',
	),
	'extensions.getCallerId': ringcentralSchemaEntry('extensions.getCallerId'),
	'extensions.getConferencing': ringcentralSchemaEntry(
		'extensions.getConferencing',
	),
	'extensions.getNotificationSettings': ringcentralSchemaEntry(
		'extensions.getNotificationSettings',
	),
	'extensions.getUpdateTask': ringcentralSchemaEntry(
		'extensions.getUpdateTask',
	),
	'extensions.getVideoConfiguration': ringcentralSchemaEntry(
		'extensions.getVideoConfiguration',
	),
	'extensions.list': ringcentralSchemaEntry('extensions.list'),
	'extensions.listFeatures': ringcentralSchemaEntry('extensions.listFeatures'),
	'extensions.listGrants': ringcentralSchemaEntry('extensions.listGrants'),
	'extensions.listPhoneNumbers': ringcentralSchemaEntry(
		'extensions.listPhoneNumbers',
	),
	'extensions.provisionUsers': ringcentralSchemaEntry(
		'extensions.provisionUsers',
	),
	'extensions.update': ringcentralSchemaEntry('extensions.update'),
	'extensions.updateBusinessHours': ringcentralSchemaEntry(
		'extensions.updateBusinessHours',
	),
	'extensions.updateCallerId': ringcentralSchemaEntry(
		'extensions.updateCallerId',
	),
	'extensions.updateConferencing': ringcentralSchemaEntry(
		'extensions.updateConferencing',
	),
	'extensions.updateMany': ringcentralSchemaEntry('extensions.updateMany'),
	'extensions.updateNotificationSettings': ringcentralSchemaEntry(
		'extensions.updateNotificationSettings',
	),
	'favoriteContacts.list': ringcentralSchemaEntry('favoriteContacts.list'),
	'favoriteContacts.replace': ringcentralSchemaEntry(
		'favoriteContacts.replace',
	),
	'fax.listCoverPages': ringcentralSchemaEntry('fax.listCoverPages'),
	'fax.send': ringcentralSchemaEntry('fax.send'),
	'files.upload': ringcentralSchemaEntry('files.upload'),
	'forwardingNumbers.create': ringcentralSchemaEntry(
		'forwardingNumbers.create',
	),
	'forwardingNumbers.delete': ringcentralSchemaEntry(
		'forwardingNumbers.delete',
	),
	'forwardingNumbers.deleteMany': ringcentralSchemaEntry(
		'forwardingNumbers.deleteMany',
	),
	'forwardingNumbers.get': ringcentralSchemaEntry('forwardingNumbers.get'),
	'forwardingNumbers.list': ringcentralSchemaEntry('forwardingNumbers.list'),
	'forwardingNumbers.update': ringcentralSchemaEntry(
		'forwardingNumbers.update',
	),
	'highVolumeSms.getBatch': ringcentralSchemaEntry('highVolumeSms.getBatch'),
	'highVolumeSms.getMessage': ringcentralSchemaEntry(
		'highVolumeSms.getMessage',
	),
	'highVolumeSms.getStatuses': ringcentralSchemaEntry(
		'highVolumeSms.getStatuses',
	),
	'highVolumeSms.listBatches': ringcentralSchemaEntry(
		'highVolumeSms.listBatches',
	),
	'highVolumeSms.listMessages': ringcentralSchemaEntry(
		'highVolumeSms.listMessages',
	),
	'highVolumeSms.listOptOuts': ringcentralSchemaEntry(
		'highVolumeSms.listOptOuts',
	),
	'highVolumeSms.sendBatch': ringcentralSchemaEntry('highVolumeSms.sendBatch'),
	'highVolumeSms.updateOptOuts': ringcentralSchemaEntry(
		'highVolumeSms.updateOptOuts',
	),
	'incomingWebhooks.activate': ringcentralSchemaEntry(
		'incomingWebhooks.activate',
	),
	'incomingWebhooks.create': ringcentralSchemaEntry('incomingWebhooks.create'),
	'incomingWebhooks.delete': ringcentralSchemaEntry('incomingWebhooks.delete'),
	'incomingWebhooks.get': ringcentralSchemaEntry('incomingWebhooks.get'),
	'incomingWebhooks.list': ringcentralSchemaEntry('incomingWebhooks.list'),
	'incomingWebhooks.listForGroup': ringcentralSchemaEntry(
		'incomingWebhooks.listForGroup',
	),
	'incomingWebhooks.suspend': ringcentralSchemaEntry(
		'incomingWebhooks.suspend',
	),
	'ivrMenus.create': ringcentralSchemaEntry('ivrMenus.create'),
	'ivrMenus.get': ringcentralSchemaEntry('ivrMenus.get'),
	'ivrMenus.list': ringcentralSchemaEntry('ivrMenus.list'),
	'ivrMenus.update': ringcentralSchemaEntry('ivrMenus.update'),
	'ivrPrompts.delete': ringcentralSchemaEntry('ivrPrompts.delete'),
	'ivrPrompts.download': ringcentralSchemaEntry('ivrPrompts.download'),
	'ivrPrompts.get': ringcentralSchemaEntry('ivrPrompts.get'),
	'ivrPrompts.list': ringcentralSchemaEntry('ivrPrompts.list'),
	'ivrPrompts.update': ringcentralSchemaEntry('ivrPrompts.update'),
	'ivrPrompts.upload': ringcentralSchemaEntry('ivrPrompts.upload'),
	'locationUpdates.assignDevices': ringcentralSchemaEntry(
		'locationUpdates.assignDevices',
	),
	'locationUpdates.assignUsers': ringcentralSchemaEntry(
		'locationUpdates.assignUsers',
	),
	'locationUpdates.getTask': ringcentralSchemaEntry('locationUpdates.getTask'),
	'locationUpdates.listDevices': ringcentralSchemaEntry(
		'locationUpdates.listDevices',
	),
	'locationUpdates.listUsers': ringcentralSchemaEntry(
		'locationUpdates.listUsers',
	),
	'messageExports.create': ringcentralSchemaEntry('messageExports.create'),
	'messageExports.get': ringcentralSchemaEntry('messageExports.get'),
	'messageExports.getArchive': ringcentralSchemaEntry(
		'messageExports.getArchive',
	),
	'messageStoreSettings.get': ringcentralSchemaEntry(
		'messageStoreSettings.get',
	),
	'messageStoreSettings.update': ringcentralSchemaEntry(
		'messageStoreSettings.update',
	),
	'messages.delete': ringcentralSchemaEntry('messages.delete'),
	'messages.deleteMany': ringcentralSchemaEntry('messages.deleteMany'),
	'messages.downloadAttachment': ringcentralSchemaEntry(
		'messages.downloadAttachment',
	),
	'messages.get': ringcentralSchemaEntry('messages.get'),
	'messages.list': ringcentralSchemaEntry('messages.list'),
	'messages.patch': ringcentralSchemaEntry('messages.patch'),
	'messages.sync': ringcentralSchemaEntry('messages.sync'),
	'messages.update': ringcentralSchemaEntry('messages.update'),
	'networks.create': ringcentralSchemaEntry('networks.create'),
	'networks.delete': ringcentralSchemaEntry('networks.delete'),
	'networks.get': ringcentralSchemaEntry('networks.get'),
	'networks.list': ringcentralSchemaEntry('networks.list'),
	'networks.update': ringcentralSchemaEntry('networks.update'),
	'notes.create': ringcentralSchemaEntry('notes.create'),
	'notes.delete': ringcentralSchemaEntry('notes.delete'),
	'notes.get': ringcentralSchemaEntry('notes.get'),
	'notes.list': ringcentralSchemaEntry('notes.list'),
	'notes.lock': ringcentralSchemaEntry('notes.lock'),
	'notes.publish': ringcentralSchemaEntry('notes.publish'),
	'notes.unlock': ringcentralSchemaEntry('notes.unlock'),
	'notes.update': ringcentralSchemaEntry('notes.update'),
	'pagerMessages.send': ringcentralSchemaEntry('pagerMessages.send'),
	'pagingGroups.assignMembers': ringcentralSchemaEntry(
		'pagingGroups.assignMembers',
	),
	'pagingGroups.listDevices': ringcentralSchemaEntry(
		'pagingGroups.listDevices',
	),
	'pagingGroups.listUsers': ringcentralSchemaEntry('pagingGroups.listUsers'),
	'permissions.check': ringcentralSchemaEntry('permissions.check'),
	'permissions.get': ringcentralSchemaEntry('permissions.get'),
	'permissions.getCategory': ringcentralSchemaEntry('permissions.getCategory'),
	'permissions.getProfile': ringcentralSchemaEntry('permissions.getProfile'),
	'permissions.list': ringcentralSchemaEntry('permissions.list'),
	'permissions.listCategories': ringcentralSchemaEntry(
		'permissions.listCategories',
	),
	'phoneNumbers.addMany': ringcentralSchemaEntry('phoneNumbers.addMany'),
	'phoneNumbers.assign': ringcentralSchemaEntry('phoneNumbers.assign'),
	'phoneNumbers.deleteMany': ringcentralSchemaEntry('phoneNumbers.deleteMany'),
	'phoneNumbers.getAddTask': ringcentralSchemaEntry('phoneNumbers.getAddTask'),
	'phoneNumbers.list': ringcentralSchemaEntry('phoneNumbers.list'),
	'phoneNumbers.parse': ringcentralSchemaEntry('phoneNumbers.parse'),
	'phoneNumbers.replace': ringcentralSchemaEntry('phoneNumbers.replace'),
	'posts.create': ringcentralSchemaEntry('posts.create'),
	'posts.delete': ringcentralSchemaEntry('posts.delete'),
	'posts.get': ringcentralSchemaEntry('posts.get'),
	'posts.list': ringcentralSchemaEntry('posts.list'),
	'posts.update': ringcentralSchemaEntry('posts.update'),
	'presence.get': ringcentralSchemaEntry('presence.get'),
	'presence.getUnified': ringcentralSchemaEntry('presence.getUnified'),
	'presence.listCallQueues': ringcentralSchemaEntry('presence.listCallQueues'),
	'presence.listCompany': ringcentralSchemaEntry('presence.listCompany'),
	'presence.update': ringcentralSchemaEntry('presence.update'),
	'presence.updateCallQueues': ringcentralSchemaEntry(
		'presence.updateCallQueues',
	),
	'presence.updateUnified': ringcentralSchemaEntry('presence.updateUnified'),
	'profileImage.delete': ringcentralSchemaEntry('profileImage.delete'),
	'profileImage.download': ringcentralSchemaEntry('profileImage.download'),
	'profileImage.downloadScaled': ringcentralSchemaEntry(
		'profileImage.downloadScaled',
	),
	'profileImage.update': ringcentralSchemaEntry('profileImage.update'),
	'profileImage.upload': ringcentralSchemaEntry('profileImage.upload'),
	'ringOut.call': ringcentralSchemaEntry('ringOut.call'),
	'ringOut.cancel': ringcentralSchemaEntry('ringOut.cancel'),
	'ringOut.get': ringcentralSchemaEntry('ringOut.get'),
	'roles.assignDefaultToUser': ringcentralSchemaEntry(
		'roles.assignDefaultToUser',
	),
	'roles.assignMany': ringcentralSchemaEntry('roles.assignMany'),
	'roles.create': ringcentralSchemaEntry('roles.create'),
	'roles.delete': ringcentralSchemaEntry('roles.delete'),
	'roles.get': ringcentralSchemaEntry('roles.get'),
	'roles.getDefault': ringcentralSchemaEntry('roles.getDefault'),
	'roles.getStandard': ringcentralSchemaEntry('roles.getStandard'),
	'roles.list': ringcentralSchemaEntry('roles.list'),
	'roles.listAssignable': ringcentralSchemaEntry('roles.listAssignable'),
	'roles.listAssigned': ringcentralSchemaEntry('roles.listAssigned'),
	'roles.listForUser': ringcentralSchemaEntry('roles.listForUser'),
	'roles.listStandard': ringcentralSchemaEntry('roles.listStandard'),
	'roles.setDefault': ringcentralSchemaEntry('roles.setDefault'),
	'roles.update': ringcentralSchemaEntry('roles.update'),
	'roles.updateForUser': ringcentralSchemaEntry('roles.updateForUser'),
	'scim.getProviderConfig': ringcentralSchemaEntry('scim.getProviderConfig'),
	'scim.getResourceType': ringcentralSchemaEntry('scim.getResourceType'),
	'scim.getSchema': ringcentralSchemaEntry('scim.getSchema'),
	'scim.listResourceTypes': ringcentralSchemaEntry('scim.listResourceTypes'),
	'scim.listSchemas': ringcentralSchemaEntry('scim.listSchemas'),
	'scimUsers.create': ringcentralSchemaEntry('scimUsers.create'),
	'scimUsers.delete': ringcentralSchemaEntry('scimUsers.delete'),
	'scimUsers.get': ringcentralSchemaEntry('scimUsers.get'),
	'scimUsers.list': ringcentralSchemaEntry('scimUsers.list'),
	'scimUsers.patch': ringcentralSchemaEntry('scimUsers.patch'),
	'scimUsers.replace': ringcentralSchemaEntry('scimUsers.replace'),
	'scimUsers.search': ringcentralSchemaEntry('scimUsers.search'),
	'sites.assignMembers': ringcentralSchemaEntry('sites.assignMembers'),
	'sites.create': ringcentralSchemaEntry('sites.create'),
	'sites.delete': ringcentralSchemaEntry('sites.delete'),
	'sites.get': ringcentralSchemaEntry('sites.get'),
	'sites.getIvrSettings': ringcentralSchemaEntry('sites.getIvrSettings'),
	'sites.list': ringcentralSchemaEntry('sites.list'),
	'sites.listAdministered': ringcentralSchemaEntry('sites.listAdministered'),
	'sites.listMembers': ringcentralSchemaEntry('sites.listMembers'),
	'sites.update': ringcentralSchemaEntry('sites.update'),
	'sites.updateAdministered': ringcentralSchemaEntry(
		'sites.updateAdministered',
	),
	'sites.updateIvrSettings': ringcentralSchemaEntry('sites.updateIvrSettings'),
	'sms.send': ringcentralSchemaEntry('sms.send'),
	'sms.sendMms': ringcentralSchemaEntry('sms.sendMms'),
	'smsTemplates.create': ringcentralSchemaEntry('smsTemplates.create'),
	'smsTemplates.delete': ringcentralSchemaEntry('smsTemplates.delete'),
	'smsTemplates.get': ringcentralSchemaEntry('smsTemplates.get'),
	'smsTemplates.list': ringcentralSchemaEntry('smsTemplates.list'),
	'smsTemplates.update': ringcentralSchemaEntry('smsTemplates.update'),
	'socialContents.create': ringcentralSchemaEntry('socialContents.create'),
	'socialContents.get': ringcentralSchemaEntry('socialContents.get'),
	'socialContents.list': ringcentralSchemaEntry('socialContents.list'),
	'socialIdentities.get': ringcentralSchemaEntry('socialIdentities.get'),
	'socialIdentities.list': ringcentralSchemaEntry('socialIdentities.list'),
	'speakerEnrollments.create': ringcentralSchemaEntry(
		'speakerEnrollments.create',
	),
	'speakerEnrollments.delete': ringcentralSchemaEntry(
		'speakerEnrollments.delete',
	),
	'speakerEnrollments.get': ringcentralSchemaEntry('speakerEnrollments.get'),
	'speakerEnrollments.list': ringcentralSchemaEntry('speakerEnrollments.list'),
	'speakerEnrollments.update': ringcentralSchemaEntry(
		'speakerEnrollments.update',
	),
	'standardGreetings.get': ringcentralSchemaEntry('standardGreetings.get'),
	'standardGreetings.list': ringcentralSchemaEntry('standardGreetings.list'),
	'subscriptions.create': ringcentralSchemaEntry('subscriptions.create'),
	'subscriptions.delete': ringcentralSchemaEntry('subscriptions.delete'),
	'subscriptions.get': ringcentralSchemaEntry('subscriptions.get'),
	'subscriptions.list': ringcentralSchemaEntry('subscriptions.list'),
	'subscriptions.renew': ringcentralSchemaEntry('subscriptions.renew'),
	'subscriptions.update': ringcentralSchemaEntry('subscriptions.update'),
	'switches.create': ringcentralSchemaEntry('switches.create'),
	'switches.createMany': ringcentralSchemaEntry('switches.createMany'),
	'switches.delete': ringcentralSchemaEntry('switches.delete'),
	'switches.get': ringcentralSchemaEntry('switches.get'),
	'switches.list': ringcentralSchemaEntry('switches.list'),
	'switches.update': ringcentralSchemaEntry('switches.update'),
	'switches.updateMany': ringcentralSchemaEntry('switches.updateMany'),
	'switches.validateMany': ringcentralSchemaEntry('switches.validateMany'),
	'tasks.complete': ringcentralSchemaEntry('tasks.complete'),
	'tasks.create': ringcentralSchemaEntry('tasks.create'),
	'tasks.delete': ringcentralSchemaEntry('tasks.delete'),
	'tasks.get': ringcentralSchemaEntry('tasks.get'),
	'tasks.list': ringcentralSchemaEntry('tasks.list'),
	'tasks.update': ringcentralSchemaEntry('tasks.update'),
	'teamMessaging.getCompany': ringcentralSchemaEntry(
		'teamMessaging.getCompany',
	),
	'teamMessaging.getPerson': ringcentralSchemaEntry('teamMessaging.getPerson'),
	'teams.addMembers': ringcentralSchemaEntry('teams.addMembers'),
	'teams.archive': ringcentralSchemaEntry('teams.archive'),
	'teams.create': ringcentralSchemaEntry('teams.create'),
	'teams.delete': ringcentralSchemaEntry('teams.delete'),
	'teams.get': ringcentralSchemaEntry('teams.get'),
	'teams.getEveryone': ringcentralSchemaEntry('teams.getEveryone'),
	'teams.join': ringcentralSchemaEntry('teams.join'),
	'teams.leave': ringcentralSchemaEntry('teams.leave'),
	'teams.list': ringcentralSchemaEntry('teams.list'),
	'teams.removeMembers': ringcentralSchemaEntry('teams.removeMembers'),
	'teams.unarchive': ringcentralSchemaEntry('teams.unarchive'),
	'teams.update': ringcentralSchemaEntry('teams.update'),
	'teams.updateEveryone': ringcentralSchemaEntry('teams.updateEveryone'),
	'userEmergencyLocations.create': ringcentralSchemaEntry(
		'userEmergencyLocations.create',
	),
	'userEmergencyLocations.delete': ringcentralSchemaEntry(
		'userEmergencyLocations.delete',
	),
	'userEmergencyLocations.get': ringcentralSchemaEntry(
		'userEmergencyLocations.get',
	),
	'userEmergencyLocations.list': ringcentralSchemaEntry(
		'userEmergencyLocations.list',
	),
	'userEmergencyLocations.update': ringcentralSchemaEntry(
		'userEmergencyLocations.update',
	),
	'userGreetings.download': ringcentralSchemaEntry('userGreetings.download'),
	'userGreetings.get': ringcentralSchemaEntry('userGreetings.get'),
	'userGreetings.upload': ringcentralSchemaEntry('userGreetings.upload'),
	'userTemplates.get': ringcentralSchemaEntry('userTemplates.get'),
	'userTemplates.list': ringcentralSchemaEntry('userTemplates.list'),
	'videoBridges.create': ringcentralSchemaEntry('videoBridges.create'),
	'videoBridges.delete': ringcentralSchemaEntry('videoBridges.delete'),
	'videoBridges.get': ringcentralSchemaEntry('videoBridges.get'),
	'videoBridges.getByPstnPin': ringcentralSchemaEntry(
		'videoBridges.getByPstnPin',
	),
	'videoBridges.getByWebPin': ringcentralSchemaEntry(
		'videoBridges.getByWebPin',
	),
	'videoBridges.getDefault': ringcentralSchemaEntry('videoBridges.getDefault'),
	'videoBridges.update': ringcentralSchemaEntry('videoBridges.update'),
	'videoDelegators.list': ringcentralSchemaEntry('videoDelegators.list'),
	'videoMeetings.get': ringcentralSchemaEntry('videoMeetings.get'),
	'videoMeetings.list': ringcentralSchemaEntry('videoMeetings.list'),
	'videoRecordings.list': ringcentralSchemaEntry('videoRecordings.list'),
	'videoRecordings.listCompany': ringcentralSchemaEntry(
		'videoRecordings.listCompany',
	),
	'webinarHistory.getInvitee': ringcentralSchemaEntry(
		'webinarHistory.getInvitee',
	),
	'webinarHistory.getOwnParticipation': ringcentralSchemaEntry(
		'webinarHistory.getOwnParticipation',
	),
	'webinarHistory.getSession': ringcentralSchemaEntry(
		'webinarHistory.getSession',
	),
	'webinarHistory.getWebinar': ringcentralSchemaEntry(
		'webinarHistory.getWebinar',
	),
	'webinarHistory.listCompanySessions': ringcentralSchemaEntry(
		'webinarHistory.listCompanySessions',
	),
	'webinarHistory.listInvitees': ringcentralSchemaEntry(
		'webinarHistory.listInvitees',
	),
	'webinarHistory.listParticipants': ringcentralSchemaEntry(
		'webinarHistory.listParticipants',
	),
	'webinarHistory.listSessions': ringcentralSchemaEntry(
		'webinarHistory.listSessions',
	),
	'webinarInvitees.delete': ringcentralSchemaEntry('webinarInvitees.delete'),
	'webinarInvitees.get': ringcentralSchemaEntry('webinarInvitees.get'),
	'webinarInvitees.list': ringcentralSchemaEntry('webinarInvitees.list'),
	'webinarInvitees.update': ringcentralSchemaEntry('webinarInvitees.update'),
	'webinarInvitees.updateMany': ringcentralSchemaEntry(
		'webinarInvitees.updateMany',
	),
	'webinarRecordings.get': ringcentralSchemaEntry('webinarRecordings.get'),
	'webinarRecordings.getCompany': ringcentralSchemaEntry(
		'webinarRecordings.getCompany',
	),
	'webinarRecordings.getDownloadLink': ringcentralSchemaEntry(
		'webinarRecordings.getDownloadLink',
	),
	'webinarRecordings.list': ringcentralSchemaEntry('webinarRecordings.list'),
	'webinarRecordings.listCompany': ringcentralSchemaEntry(
		'webinarRecordings.listCompany',
	),
	'webinarRegistrants.create': ringcentralSchemaEntry(
		'webinarRegistrants.create',
	),
	'webinarRegistrants.delete': ringcentralSchemaEntry(
		'webinarRegistrants.delete',
	),
	'webinarRegistrants.get': ringcentralSchemaEntry('webinarRegistrants.get'),
	'webinarRegistrants.list': ringcentralSchemaEntry('webinarRegistrants.list'),
	'webinarRegistration.getSession': ringcentralSchemaEntry(
		'webinarRegistration.getSession',
	),
	'webinarRegistration.updateSession': ringcentralSchemaEntry(
		'webinarRegistration.updateSession',
	),
	'webinarSessions.create': ringcentralSchemaEntry('webinarSessions.create'),
	'webinarSessions.delete': ringcentralSchemaEntry('webinarSessions.delete'),
	'webinarSessions.get': ringcentralSchemaEntry('webinarSessions.get'),
	'webinarSessions.list': ringcentralSchemaEntry('webinarSessions.list'),
	'webinarSessions.listCompany': ringcentralSchemaEntry(
		'webinarSessions.listCompany',
	),
	'webinarSessions.update': ringcentralSchemaEntry('webinarSessions.update'),
	'webinarSubscriptions.create': ringcentralSchemaEntry(
		'webinarSubscriptions.create',
	),
	'webinarSubscriptions.delete': ringcentralSchemaEntry(
		'webinarSubscriptions.delete',
	),
	'webinarSubscriptions.get': ringcentralSchemaEntry(
		'webinarSubscriptions.get',
	),
	'webinarSubscriptions.list': ringcentralSchemaEntry(
		'webinarSubscriptions.list',
	),
	'webinarSubscriptions.renew': ringcentralSchemaEntry(
		'webinarSubscriptions.renew',
	),
	'webinarSubscriptions.update': ringcentralSchemaEntry(
		'webinarSubscriptions.update',
	),
	'webinars.create': ringcentralSchemaEntry('webinars.create'),
	'webinars.delete': ringcentralSchemaEntry('webinars.delete'),
	'webinars.get': ringcentralSchemaEntry('webinars.get'),
	'webinars.list': ringcentralSchemaEntry('webinars.list'),
	'webinars.update': ringcentralSchemaEntry('webinars.update'),
	'wirelessPoints.create': ringcentralSchemaEntry('wirelessPoints.create'),
	'wirelessPoints.createMany': ringcentralSchemaEntry(
		'wirelessPoints.createMany',
	),
	'wirelessPoints.delete': ringcentralSchemaEntry('wirelessPoints.delete'),
	'wirelessPoints.get': ringcentralSchemaEntry('wirelessPoints.get'),
	'wirelessPoints.list': ringcentralSchemaEntry('wirelessPoints.list'),
	'wirelessPoints.update': ringcentralSchemaEntry('wirelessPoints.update'),
	'wirelessPoints.updateMany': ringcentralSchemaEntry(
		'wirelessPoints.updateMany',
	),
	'wirelessPoints.validateMany': ringcentralSchemaEntry(
		'wirelessPoints.validateMany',
	),
} satisfies RequiredPluginEndpointSchemas<typeof ringcentralEndpointsNested>;

export const ringcentralEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Get Account Info. Returns basic information about a particular RingCentral customer account. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'account.getBusinessAddress': {
		riskLevel: 'read',
		description:
			'Get Account Business Address. Returns business address of a company. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'account.getBusinessHours': {
		riskLevel: 'read',
		description:
			'Get Company Business Hours. Returns the company business hours schedule. Business hours (and After hours - all the remaining time) schedules are commonly used for setting call handling rules - `business-hours-rule` and `after-hours-rule` correspondingly. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'account.getForwardAllCalls': {
		riskLevel: 'read',
		description:
			'Get Forward All Company Calls. Returns information about *Forward All Company Calls* feature setting. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'account.getPhoneNumber': {
		riskLevel: 'read',
		description:
			'Get Phone Number. Returns phone number(s) belonging to a certain account or extension by phoneNumberId(s). Batch request syntax is supported. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'account.getProvisioningInfo': {
		riskLevel: 'read',
		description:
			'Get Account Info. Returns basic information about particular RingCentral account. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'account.getServiceInfo': {
		riskLevel: 'read',
		description:
			'Get Account Service Info. Returns the information about service plan, available features and limitations for a particular RingCentral customer account. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'account.listPhoneNumbers': {
		riskLevel: 'read',
		description:
			'List Company Phone Numbers. Returns the list of phone numbers assigned to RingCentral customer account. Both company-level and extension-level numbers are returned. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Heavy.',
	},
	'account.sendActivationEmail': {
		riskLevel: 'destructive',
		description:
			'Send/Resend Activation Email. Sends/resends activation email to the system user of unconfirmed account. RingCentral emails the account activation link. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'account.sendWelcomeEmail': {
		riskLevel: 'destructive',
		description:
			'Send/Resend Welcome Email. Sends/resends welcome email to the system user of confirmed account. RingCentral emails the welcome message to the address. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'account.updateBusinessAddress': {
		riskLevel: 'write',
		description:
			'Update Company Business Address. Updates the business address of a company that account is linked to. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'account.updateBusinessHours': {
		riskLevel: 'destructive',
		description:
			"Update Company Business Hours. Updates the company business hours schedule. It changes when the company's after-hours call rules apply. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Medium.",
	},
	'account.updateForwardAllCalls': {
		riskLevel: 'destructive',
		description:
			'Update Forward All Company Calls. Updates *Forward All Company Calls* feature setting. It forwards every call to the company number to another destination. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'adaptiveCards.create': {
		riskLevel: 'destructive',
		description:
			'Create Adaptive Card. Creates a new adaptive card in the chat specified in path. The card is posted to the chat for every member. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'adaptiveCards.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Adaptive Card. Deletes an adaptive card by ID. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'adaptiveCards.get': {
		riskLevel: 'read',
		description:
			'Get Adaptive Card. Returns adaptive card(s) with given id(s). App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'adaptiveCards.update': {
		riskLevel: 'destructive',
		description:
			'Update Adaptive Card. Updates an adaptive card. The edit is shown to every member of the chat. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'ai.analyzeInteraction': {
		riskLevel: 'destructive',
		description:
			'Interaction Analytics. Returns multiple insights including summaries, emotion, key phrases, questions asked, and more in a single API call. RingCentral AI analyses the recording (billed per use). App permission: AI. Rate limit group: Heavy.',
	},
	'ai.diarize': {
		riskLevel: 'destructive',
		description:
			'Speaker Diarization. Identifies who said what. Speaker diarization will identify the speaker for each segment so you can tell who spoke the sentence, paragraph, or phrase. RingCentral AI analyses the speakers in the recording (billed per use). App permission: AI. Rate limit group: Heavy.',
	},
	'ai.getJob': {
		riskLevel: 'read',
		description:
			'Get Async Task Status. Returns async task status by Job ID. App permission: AI. Rate limit group: Heavy.',
	},
	'ai.identifySpeakers': {
		riskLevel: 'destructive',
		description:
			'Speaker Identification. Returns Speaker Identification to the provided webhook URI. RingCentral AI matches voices against enrolled speakers (billed per use). App permission: AI. Rate limit group: Heavy.',
	},
	'ai.punctuate': {
		riskLevel: 'destructive',
		description:
			'Smart Punctuation. Returns Smart Punctuation to the provided webhook URI. RingCentral AI punctuates the text (billed per use). App permission: AI. Rate limit group: Heavy.',
	},
	'ai.summarize': {
		riskLevel: 'destructive',
		description:
			'Conversational Summarization. Returns Conversational Summarization to the webhook URI for segmented transcript of audios with start, end, speakerId, text(alphanumeric and punctuations). RingCentral AI summarises the text (billed per use). App permission: AI. Rate limit group: Heavy.',
	},
	'ai.transcribe': {
		riskLevel: 'destructive',
		description:
			'Speech to Text Conversion. Returns Speech to Text Conversion to the provided webhook URI. RingCentral AI transcribes the recording (billed per use). App permission: AI. Rate limit group: Heavy.',
	},
	'analytics.aggregateCalls': {
		riskLevel: 'read',
		description:
			'Calls Aggregation Data. Returns call aggregations filtered by parameters specified. App permission: Analytics. Rate limit group: Light.',
	},
	'analytics.callsTimeline': {
		riskLevel: 'read',
		description:
			'Calls Timeline Data. Returns time-value data aggregations filtered by parameters specified. App permission: Analytics. Rate limit group: Light.',
	},
	'answeringRules.create': {
		riskLevel: 'destructive',
		description:
			"Create Call Handling Rule. Creates a custom call handling rule for a particular caller ID. Call handling rules can forward the user's calls to any number. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.",
	},
	'answeringRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Call Handling Rule. Deletes a custom call handling rule by a particular ID. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'answeringRules.get': {
		riskLevel: 'read',
		description:
			'Get Call Handling Rule. Returns a call handling rule by ID. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'answeringRules.list': {
		riskLevel: 'read',
		description:
			'List Call Handling Rules. Returns call handling rules of an extension. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'answeringRules.update': {
		riskLevel: 'destructive',
		description:
			"Update Call Handling Rule. Updates a custom call handling rule for a particular caller ID. Call handling rules can forward the user's calls to any number. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.",
	},
	'apiInfo.getVersion': {
		riskLevel: 'read',
		description:
			'Get Version Info. Returns current API version info by apiVersion. Rate limit group: NoThrottling.',
	},
	'apiInfo.listVersions': {
		riskLevel: 'read',
		description:
			'Get API Versions. Returns current API version(s) and server info. Rate limit group: NoThrottling.',
	},
	'auditTrail.search': {
		riskLevel: 'read',
		description:
			'Search Audit Trail Data. Returns the audit trail data with specific filters applied. Audit trail searching is limited to the last 10,000 records or last 180 days, whichever comes first. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAuditTrail. Rate limit group: Heavy.',
	},
	'callLog.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete User Call Records. Deletes filtered call log records. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditCallLog. Rate limit group: Heavy.',
	},
	'callLog.get': {
		riskLevel: 'read',
		description:
			'Get User Call Record(s). Returns call log records by ID. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadCallLog. Rate limit group: Heavy.',
	},
	'callLog.list': {
		riskLevel: 'read',
		description:
			'List User Call Records. Returns call log records filtered by parameters specified. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadCallLog. Rate limit group: Heavy.',
	},
	'callLog.listActive': {
		riskLevel: 'read',
		description:
			'List User Active Calls. Returns records of all extension calls that are in progress, ordered by start time in descending order. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadCallLog. Rate limit group: Heavy.',
	},
	'callLog.sync': {
		riskLevel: 'read',
		description:
			'Sync User Call Log. Synchronizes the user call log records. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadCallLog. Rate limit group: Heavy.',
	},
	'callMonitoringGroups.assignMembers': {
		riskLevel: 'destructive',
		description:
			'Update Call Monitoring Group List. Updates a list of call monitoring groups. It sets who can listen to whose live calls. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Heavy.',
	},
	'callMonitoringGroups.create': {
		riskLevel: 'destructive',
		description:
			"Create Call Monitoring Group. Creates a new call monitoring group. Monitoring groups let supervisors listen to members' live calls. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Medium.",
	},
	'callMonitoringGroups.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Call Monitoring Group. Removes information about a call monitoring group specified in path. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'callMonitoringGroups.list': {
		riskLevel: 'read',
		description:
			'List Call Monitoring Groups. Returns a list of call monitoring groups filtered by an extension. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'callMonitoringGroups.listMembers': {
		riskLevel: 'read',
		description:
			'List Call Monitoring Group Members. Returns a list of members for a call monitoring group specified in path. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'callMonitoringGroups.update': {
		riskLevel: 'destructive',
		description:
			"Update Call Monitoring Group. Updates a call monitoring group name. Monitoring groups let supervisors listen to members' live calls. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Medium.",
	},
	'callParties.answer': {
		riskLevel: 'destructive',
		description:
			'Answer Call Party. Answers a call on a certain device by passing the corresponding device ID in request body. Supported for call forwarding, call transfer, call flip and call queues. It answers the incoming call on the device. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.bridge': {
		riskLevel: 'destructive',
		description:
			'Bridge Call Party. Allows the user to connect multiple call session participants over a conference call bridge. The current active call session ID and party ID of the user within this session should be specified in path; the bridged call session ID and party ID of the user within that session should be specified in request body. Thus, the user connects participants of two sessions into the one conference call using his/her own party IDs from both sessions.". It joins two live calls together. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Call Party. Deletes a party from a call session by ID. A party can be deleted only if supervised or parked. It is possible to delete only one conference participant per request. It drops the party from the live call. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.flip': {
		riskLevel: 'destructive',
		description:
			"Call Flip on Party. Performs call flip procedure by holding opposite party and calling to the specified target. It moves the live call to another of the user's numbers. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.",
	},
	'callParties.forward': {
		riskLevel: 'destructive',
		description:
			'Forward Call Party. Forwards a non-answered incoming call to the specified call party. Applicable for a call session in "Setup" or "Proceeding" state. It forwards the ringing call to another number, extension or voicemail. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.get': {
		riskLevel: 'read',
		description:
			'Get Call Party Status. Returns a call party status by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.hold': {
		riskLevel: 'destructive',
		description:
			"Hold Call Party. Puts the party to stand-alone mode and starts to play Hold Music according to configuration & state to peers. There is a known limitation for Hold API - hold via REST API doesn't work with hold placed via RingCentral apps or HardPhone. It means that if you muted participant via Call Control API and RingCentral Desktop app, then you need to un-hold both endpoints to remove Hold Music and bring media back. It acts on a live phone call with real people on the line. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.",
	},
	'callParties.ignore': {
		riskLevel: 'destructive',
		description:
			'Ignore Call in Queue. Ignores a call to a call queue agent in `Setup` or `Proceeding` state. It passes the queue call on to the next agent. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.park': {
		riskLevel: 'destructive',
		description:
			'Call Park. Parks a call to a virtual location from where it can further be retrieved by any user from any phone of the system. The call session and call party identifiers should be specified in path. Currently, the users can park only their own incoming calls. Up to 50 calls can be parked simultaneously. Park location starts with asterisk (*) and ranges 801-899. It parks the live call on a park location anyone in the company can pick up. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.pickup': {
		riskLevel: 'destructive',
		description:
			'Pickup Call. Picks up a call parked to the specified park location. It picks up a call ringing on another extension. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.reject': {
		riskLevel: 'destructive',
		description:
			'Reject Call Party. Rejects an inbound call in a "Setup" or "Proceeding" state. It rejects the incoming call (it goes to voicemail). Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.reply': {
		riskLevel: 'destructive',
		description:
			'Reply with Text. Replies with text/pattern without picking up a call. It answers the caller with a text message. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.startRecording': {
		riskLevel: 'destructive',
		description:
			'Create Recording. Starts a new call recording for the party. It starts recording the live call. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.supervise': {
		riskLevel: 'destructive',
		description:
			"Supervise Call Party. Allows to monitor a call party in 'Listen' mode. Input parameters are extension number of a monitored user and internal identifier of a supervisor's device. Call session and party identifiers should be specified in path. Please note that for this method dual channel audio flow is supported, which means that you need to make one more request for monitoring the second participant of a call. And as a result of each monitoring request the client receives SIP invite with the following header `p-rc-api-monitoring-ids` containing IDs of the monitored party and session. The flow is supported for calls with no more than 2 participants. A supervisor device starts listening to (or joining) the live call. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.",
	},
	'callParties.transfer': {
		riskLevel: 'destructive',
		description:
			'Transfer Call Party. Transfers an answered call to the specified call party. Applicable for a call session in "Answered" or "Hold" state. It transfers the live call to another number, extension or voicemail. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callParties.unhold': {
		riskLevel: 'destructive',
		description:
			"Un-hold Call Party. Brings a party back into a call and stops to play Hold Music. There is a known limitation for Hold API - hold via REST API doesn't work with hold placed via RingCentral apps or HardPhone. It means that if you muted participant via Call Control API and RingCentral Desktop app, then you need to un-hold both endpoints to remove Hold Music and bring media back. It acts on a live phone call with real people on the line. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.",
	},
	'callParties.update': {
		riskLevel: 'destructive',
		description:
			"Update Call Party. Modifies a call party by ID. There is a known limitation for Mute scenario - mute via REST API doesn't work with mute placed via RingCentral apps or HardPhone. It means that if you muted participant via Call Control API and RingCentral Desktop app you need to unmute both endpoints to bring the media back. It mutes or unmutes the party on the live call. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.",
	},
	'callParties.updateRecording': {
		riskLevel: 'destructive',
		description:
			'Pause/Resume Recording. It pauses or resumes recording the live call. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'callQueues.assignMembers': {
		riskLevel: 'destructive',
		description:
			"Assign Multiple Call Queue Members. Assigns multiple call queue members to call queue group. It changes who receives the queue's calls. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Heavy.",
	},
	'callQueues.get': {
		riskLevel: 'read',
		description:
			'Get Call Queue. Returns basic information on a call queue group extension. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'callQueues.getOverflowSettings': {
		riskLevel: 'read',
		description:
			'Get Call Queue Overflow Settings. Returns overflow settings for a call queue specified in path. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Heavy.',
	},
	'callQueues.getPresence': {
		riskLevel: 'read',
		description:
			'Get Call Queue Presence. Returns presence status of the call queue members. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadPresence. Rate limit group: Light.',
	},
	'callQueues.list': {
		riskLevel: 'read',
		description:
			'List Call Queues. Returns a call queue list. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'callQueues.listMembers': {
		riskLevel: 'read',
		description:
			'List Call Queue Members. Returns a list of call queue group members. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'callQueues.update': {
		riskLevel: 'destructive',
		description:
			"Update Call Queue. Updates information on a call queue group extension. It can change the queue's routing and hours. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Light.",
	},
	'callQueues.updateForUser': {
		riskLevel: 'destructive',
		description:
			'Update User Call Queues. Updates a list of call queues where the user is an agent. This is a full update request, which means that if any call queue where the user is an agent is not mentioned in request, then the user is automatically removed from this queue. It changes which queues ring the user. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'callQueues.updateOverflowSettings': {
		riskLevel: 'destructive',
		description:
			"Update Call Queue Overflow Settings. Updates overflow settings for a call queue specified in path. It changes where the queue's calls go when it is full. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Heavy.",
	},
	'callQueues.updatePresence': {
		riskLevel: 'destructive',
		description:
			'Update Call Queue Presence. Updates presence status of the call queue members in the specified queue. It changes which agents the queue rings. Pass `~` as `accountId` for the account the token belongs to. App permission: EditPresence. Rate limit group: Medium.',
	},
	'callRecordingSettings.deleteAllCustomGreetings': {
		riskLevel: 'destructive',
		description:
			'Delete Call Recording Custom Greeting List. Deletes call recording custom greetings. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'callRecordingSettings.deleteCustomGreeting': {
		riskLevel: 'destructive',
		description:
			'Delete Call Recording Custom Greeting. Deletes call recording custom greeting(s). Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'callRecordingSettings.get': {
		riskLevel: 'read',
		description:
			'Get Call Recording Settings. Returns call recording settings. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'callRecordingSettings.listCustomGreetings': {
		riskLevel: 'read',
		description:
			'Get Call Recording Custom Greeting List. Returns call recording custom greetings. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'callRecordingSettings.listExtensions': {
		riskLevel: 'read',
		description:
			'Get Call Recording Extension List. Returns the list of extensions to be recorded. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'callRecordingSettings.update': {
		riskLevel: 'destructive',
		description:
			'Update Call Recording Settings. Updates current call recording settings. It turns automatic or on-demand call recording on or off for the account. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'callRecordingSettings.updateExtensions': {
		riskLevel: 'destructive',
		description:
			'Update Call Recording Extension List. Creates or updates the list of extensions to be recorded. It turns call recording on or off for the extensions. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'callRecordings.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Company Call Recordings. Deletes company call recordings by their IDs. *Please note:* This method deletes the recording file itself, not the record of it in the call log. Pass `~` as `accountId` for the account the token belongs to. App permission: EditCallLog. Rate limit group: Heavy.',
	},
	'callRecordings.download': {
		riskLevel: 'read',
		description:
			'Get Call Recording Content. Returns media content of a call recording (`audio/mpeg` or `audio/wav`) This API must be called via media API entry point, e.g. https://media.ringcentral.com. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadCallRecording. Rate limit group: Heavy.',
	},
	'callRecordings.get': {
		riskLevel: 'read',
		description:
			'Get Call Recording. Returns call recordings by ID(s). Pass `~` as `accountId` for the account the token belongs to. App permission: ReadCallRecording. Rate limit group: Heavy.',
	},
	'callerBlocking.addNumber': {
		riskLevel: 'destructive',
		description:
			'Add Blocked/Allowed Number. Updates either blocked or allowed phone number list with a new phone number. It changes which callers are blocked or allowed. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'callerBlocking.deleteNumber': {
		riskLevel: 'destructive',
		description:
			'Delete Blocked/Allowed Number. Deletes blocked or allowed phone number(s) by their ID(s). Batch request is supported. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'callerBlocking.get': {
		riskLevel: 'read',
		description:
			'Get Caller Blocking Settings. Returns the current caller blocking settings of a user. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'callerBlocking.getNumber': {
		riskLevel: 'read',
		description:
			'Get Blocked/Allowed Number. Returns blocked or allowed phone number(s) by their ID(s). Batch request syntax is supported. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'callerBlocking.listNumbers': {
		riskLevel: 'read',
		description:
			'List Blocked/Allowed Phone Numbers. Returns the lists of blocked and allowed phone numbers. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'callerBlocking.update': {
		riskLevel: 'destructive',
		description:
			'Update Caller Blocking Settings. Updates the current caller blocking settings of a user. It changes which callers are blocked. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Light.',
	},
	'callerBlocking.updateNumber': {
		riskLevel: 'destructive',
		description:
			'Update Blocked/Allowed Number. Updates blocked or allowed phone number(s) by their ID(s). Batch request syntax is supported. It changes whether the number is blocked. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'calls.bringIn': {
		riskLevel: 'destructive',
		description:
			'Bring-In Call Party. Adds a new party to the call session by bringing in an established SIP call connection. The maximum number of parties to bring in is 10; only 1 call party can be added per request. Currently, the method is supported for sessions of the `Conference` origin only. RingCentral calls the party into the live conference. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'calls.callOut': {
		riskLevel: 'destructive',
		description:
			'Make CallOut. Creates a new outbound call out session. Currently this method is supported for Softphone/Hardphone only, since device IDs for WebRTC/Mobile apps cannot be obtained. RingCentral places a real outbound call from the device to the number. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Heavy.',
	},
	'calls.drop': {
		riskLevel: 'destructive',
		description:
			'Drop Call Session. Drops a call session. It ends the live call for everyone on it. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'calls.get': {
		riskLevel: 'read',
		description:
			'Get Call Session Status. Returns the status of a call session by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.',
	},
	'calls.startConference': {
		riskLevel: 'destructive',
		description:
			'Start Conference Call Session. Initiates a conference call session. It starts a conference call session that people can be brought into. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Heavy.',
	},
	'calls.supervise': {
		riskLevel: 'destructive',
		description:
			"Supervise Call Session. Allows monitoring a call session in 'Listen' mode. Input parameters should contain internal identifiers of a monitored user and a supervisor's device. Call session should be specified in path. Please note that this method supports single channel audio flow, which means that audio of both call participants is mixed and delivered to the supervisor in single audio channel. Currently this method is supported for Softphone/Hardphone only, since device IDs for WebRTC/Mobile apps cannot be obtained. A supervisor device starts listening to (or joining) a live call. Pass `~` as `accountId` for the account the token belongs to. App permission: CallControl. Rate limit group: Light.",
	},
	'chats.favorite': {
		riskLevel: 'write',
		description:
			"Add Chat to Favorites. Adds the specified chat to the users's list of favorite chats. App permission: TeamMessaging. Rate limit group: Medium.",
	},
	'chats.get': {
		riskLevel: 'read',
		description:
			"Get Chat. Returns information about a chat by ID. Note 'Chat' is a general name for all types of threads including *Personal* (user's own me-chat), *Direct* (one on one chat), *Group* (chat of 3-15 participants without specific name), *Team* (chat of 2 and more participants, with a specific name), *Everyone* (company chat including all employees, with a specific name).\". App permission: TeamMessaging. Rate limit group: Light.",
	},
	'chats.list': {
		riskLevel: 'read',
		description:
			'List Chats. Returns the list of chats where the user is a member and also public teams that can be joined. All records in response are sorted by creation time of a chat in ascending order. Chat types There are multiple types of chats, including: Personal - each user is given a dedicated "personal chat" in which they are the only member. Direct - a chat between two individuals. Group - a chat between three or more named individuals. A "group" chat has no name. Team - a chat related to a specific topic. Members can come and go freely from this chat type. Everyone - a special chat containing every individual in a company. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'chats.listFavorites': {
		riskLevel: 'read',
		description:
			"List Favorite Chats. Returns a list of the current user's favorite chats. App permission: TeamMessaging. Rate limit group: Light.",
	},
	'chats.listRecent': {
		riskLevel: 'read',
		description:
			'List Recent Chats. Returns recent chats where the user is a member. All records in response are sorted by the `lastModifiedTime` in descending order (the latest changed chat is displayed first on page). App permission: TeamMessaging. Rate limit group: Light.',
	},
	'chats.unfavorite': {
		riskLevel: 'write',
		description:
			"Remove Chat from Favorites. Removes the specified chat from the users's list of favorite chats. App permission: TeamMessaging. Rate limit group: Medium.",
	},
	'companyAnsweringRules.create': {
		riskLevel: 'destructive',
		description:
			'Create Company Call Handling Rule. Creates call handling rule on account level. Company call handling rules can send every company call elsewhere. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'companyAnsweringRules.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Company Call Handling Rule. Deletes a company custom call handling rule by a particular ID. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'companyAnsweringRules.get': {
		riskLevel: 'read',
		description:
			'Get Company Call Handling Rule. Returns a company call handling rule by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'companyAnsweringRules.list': {
		riskLevel: 'read',
		description:
			'List Company Call Handling Rules. Returns a list of company call handling rules. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'companyAnsweringRules.update': {
		riskLevel: 'destructive',
		description:
			'Update Company Call Handling Rule. Updates a company call handling rule. Company call handling rules can send every company call elsewhere. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'companyCallLog.get': {
		riskLevel: 'read',
		description:
			'Get Company Call Record(s). Returns individual call log record(s) by ID. Batch syntax is supported. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadCallLog. Rate limit group: Heavy.',
	},
	'companyCallLog.list': {
		riskLevel: 'read',
		description:
			'List Company Call Records. Returns call log records filtered by parameters specified. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadCallLog. Rate limit group: Heavy.',
	},
	'companyCallLog.listActive': {
		riskLevel: 'read',
		description:
			'List Company Active Calls. Returns records of all calls that are in progress, ordered by start time in descending order. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadCallLog. Rate limit group: Heavy.',
	},
	'companyCallLog.sync': {
		riskLevel: 'read',
		description:
			'Sync Company Call Log. Synchronizes company call log records. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadCallLog. Rate limit group: Heavy.',
	},
	'companyGreetings.download': {
		riskLevel: 'read',
		description:
			'Get Account Greeting Media Content. Returns account-level greeting media contents. This API must be called via media API entry point, e.g. https://media.ringcentral.com. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Heavy.',
	},
	'companyGreetings.upload': {
		riskLevel: 'write',
		description:
			'Create Company Greeting. Creates a custom company greeting. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'companySmsTemplates.create': {
		riskLevel: 'write',
		description:
			'Create Company Message Template. Creates a new text message template on a company level. Maximum number of company templates is 50. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'companySmsTemplates.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Company Message Template. Deletes a company text message template. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'companySmsTemplates.get': {
		riskLevel: 'read',
		description:
			'Get Company Message Template. Returns a company text message template by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'companySmsTemplates.list': {
		riskLevel: 'read',
		description:
			'List Company Message Templates. Returns a list of company text message templates. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'companySmsTemplates.update': {
		riskLevel: 'write',
		description:
			'Update Company Message Template. Updates a company text message template. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'complianceExports.create': {
		riskLevel: 'destructive',
		description:
			'Create Data Export Task. Creates a task for Glip data export and returns a link at which the exported data will be available in future once the task is implemented. The exported data can be downloaded by calling Get Data Export Task method with the specified task ID. Simultaneously no more than 2 tasks per company can be created. It exports every team messaging post, file and member list in the range. App permission: TeamMessaging. Rate limit group: Heavy.',
	},
	'complianceExports.get': {
		riskLevel: 'read',
		description:
			'Get Data Export Task. Returns the links for downloading Glip data exported within the specified task. If the export task is still in progress, then only the task status will be returned. If the data is ready for downloading, then the list of URLs will be returned. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'complianceExports.list': {
		riskLevel: 'read',
		description:
			'List Data Export Tasks. Returns the list of Glip data export tasks. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Create User Contact. Creates the user personal contact. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: Contacts. Rate limit group: Heavy.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete User Contact(s). Deletes the user personal contact(s). Batch request syntax is supported. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: Contacts. Rate limit group: Heavy.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Get User Contact(s). Returns the user personal contact(s). Batch request syntax is supported. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadContacts. Rate limit group: Heavy.',
	},
	'contacts.getUploadTask': {
		riskLevel: 'read',
		description:
			'Get Contacts Upload Task. Returns the status of a task on adding multiple contacts to multiple extensions. Pass `~` as `accountId` for the account the token belongs to. App permission: Contacts. Rate limit group: Light.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'List Contacts. Returns the user personal contacts. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadContacts. Rate limit group: Heavy.',
	},
	'contacts.patch': {
		riskLevel: 'write',
		description:
			'Update Contact Attributes. Updates particular values of a personal contact attributes specified in request (partial resource update). Omitted attributes will remain unchanged. If any attribute is passed in request body with the null value, then this attribute value will be removed. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: Contacts. Rate limit group: Heavy.',
	},
	'contacts.sync': {
		riskLevel: 'read',
		description:
			'Address Book Synchronization. Synchronizes user contacts. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadContacts. Rate limit group: Heavy.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Update User Contact(s). Updates the user personal contact(s) (full resource update). Batch request syntax is supported. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: Contacts. Rate limit group: Heavy.',
	},
	'contacts.uploadMany': {
		riskLevel: 'write',
		description:
			'Upload Multiple User Contacts. Uploads multiple contacts for multiple extensions at once. Maximum 500 extensions can be uploaded per request. Max amount of contacts that can be uploaded per extension is 10,000. Each contact uploaded for a certain extension is not visible to other extensions. Pass `~` as `accountId` for the account the token belongs to. App permission: Contacts. Rate limit group: Heavy.',
	},
	'conversations.create': {
		riskLevel: 'destructive',
		description:
			"Create/Open Conversation. Creates a new conversation or opens the existing one. If the conversation already exists, then its ID will be returned in response. A conversation is an adhoc discussion between a particular set of users, not featuring any specific name or description; it is a chat of 'Group' type. If you add a person to the existing conversation (group), it creates a whole new conversation. It opens a conversation with the members, which they see in their chat list. App permission: TeamMessaging. Rate limit group: Medium.",
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			"Get Conversation. Returns information about the specified conversation, including the list of conversation participants. A conversation is an adhoc discussion between a particular set of users, not featuring any specific name or description; it is a chat of 'Group' type. If you add a person to the existing conversation, it creates a whole new conversation. App permission: TeamMessaging. Rate limit group: Light.",
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'List Conversations. Returns the list of conversations where the user is a member. All records in response are sorted by creation time of a conversation in ascending order. Conversation is a chat of the *Group* type. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'customFields.create': {
		riskLevel: 'write',
		description:
			'Create Custom Field. Creates custom field attached to the object. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'customFields.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Custom Field. Deletes custom field(s) by ID(s) with the corresponding values. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description:
			'Get Custom Field List. Returns the list of created custom fields. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'customFields.update': {
		riskLevel: 'write',
		description:
			'Update Custom Field. Updates custom field by ID specified in path. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'deviceInventory.add': {
		riskLevel: 'destructive',
		description:
			'Add Phone to Inventory. Adds an existing phone (customer provided device - BYOD) as an unassigned device to the account inventory. It adds devices to the account inventory, which RingCentral bills. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'deviceInventory.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete Device from Inventory. Deletes an existing unassigned (without digital line or phone number) device or multiple devices from the account inventory. It is possible to delete up to 10 devices per request. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'devices.addMany': {
		riskLevel: 'destructive',
		description:
			'Add BYOD Devices. Adds multiple BYOD (customer provided) devices to an account. It adds devices (and their lines) to the account, which RingCentral bills. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'devices.delete': {
		riskLevel: 'destructive',
		description:
			'Remove phone line. Disassociates a phone line (DL & Device) from an extension: if the value of `keepAssetsInInventory` is `true`, the given device is moved to unassigned devices and the number is moved to the number inventory; if the value of `keepAssetsInInventory` is `false`, the given device and number is removed from the account; if the parameter `keepAssetsInInventory` is not set (empty body), default value `true` is set. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'devices.get': {
		riskLevel: 'read',
		description:
			'Get Device. Returns account device(s) by their ID(s). Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'devices.getSipInfo': {
		riskLevel: 'destructive',
		description:
			"Get Device SIP Info. Returns device SIP information. The result has the device's SIP credentials (user name and password). Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.",
	},
	'devices.listForExtension': {
		riskLevel: 'read',
		description:
			'List Extension Devices. Returns devices of an extension or multiple extensions by their ID(s). Batch request is supported. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'devices.registerSip': {
		riskLevel: 'destructive',
		description:
			'Register Device. Creates SIP registration of a device/application (WebPhone, Mobile, Softphone). It provisions a SIP device and returns its SIP credentials (user name and password). App permission: VoipCalling. Rate limit group: Heavy.',
	},
	'devices.replace': {
		riskLevel: 'destructive',
		description:
			"Swap Devices. Replaces the user device with another device, which is assigned to an extension or is stored in the inventory of the same account. Currently, the following device types can be swapped - `HardPhone` and `OtherPhone`. Please note: This method allows replacing a device itself, while a phone number, a digital Line and an emergency address associated with this device remain unchanged and will still work together in a chain with the replacement device. If a target device is from the inventory, then a source device will be moved to the inventory, and a target device will be assigned to the current extension. It moves the user's line to another device. Pass `~` as `extensionId` for the signed-in user. App permission: EditAccounts. Rate limit group: Medium.",
	},
	'devices.update': {
		riskLevel: 'destructive',
		description:
			"Update Device. Updates account device(s) by their ID(s). It can change the phone's lines and emergency address. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.",
	},
	'devices.updateEmergency': {
		riskLevel: 'destructive',
		description:
			'Update Device Emergency Info. Updates account device emergency information. The emergency address is where 911 dispatches help for calls from the device. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'dictionary.getCountry': {
		riskLevel: 'read',
		description:
			'Get Country. Returns information on a specific country. Rate limit group: Light.',
	},
	'dictionary.getLanguage': {
		riskLevel: 'read',
		description:
			'Get Language. Returns a language by ID. Rate limit group: Light.',
	},
	'dictionary.getState': {
		riskLevel: 'read',
		description:
			'Get State. Returns information on a specific state by ID. Rate limit group: Light.',
	},
	'dictionary.getTimezone': {
		riskLevel: 'read',
		description:
			'Get Timezone. Returns information on a certain timezone. Rate limit group: Light.',
	},
	'dictionary.listContractedCountries': {
		riskLevel: 'read',
		description:
			'List Contracted Countries. Returns the list of contracted countries for the given brand. Rate limit group: Light.',
	},
	'dictionary.listCountries': {
		riskLevel: 'read',
		description:
			'List Countries. Returns all countries available for calling. Rate limit group: Light.',
	},
	'dictionary.listDomesticCountries': {
		riskLevel: 'read',
		description:
			'List Domestic Countries. Returns the list of domestic countries for account contracted country and brand. Rate limit group: Light.',
	},
	'dictionary.listLanguages': {
		riskLevel: 'read',
		description:
			'List Languages. Returns information about the supported languages. Rate limit group: Light.',
	},
	'dictionary.listLocations': {
		riskLevel: 'read',
		description:
			'List Locations. Returns all available locations for a certain state. Rate limit group: Light.',
	},
	'dictionary.listStates': {
		riskLevel: 'read',
		description:
			'List States. Returns all states of a certain country. Rate limit group: Light.',
	},
	'dictionary.listTimezones': {
		riskLevel: 'read',
		description:
			'List Timezones. Returns all available timezones. Rate limit group: Light.',
	},
	'directory.get': {
		riskLevel: 'read',
		description:
			'Get Corporate Directory Entry. Returns contact information on a particular corporate user of a federated account. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'directory.getFederation': {
		riskLevel: 'read',
		description:
			'Get Account Federation. Returns information on a federation and associated accounts. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'directory.list': {
		riskLevel: 'read',
		description:
			'Get Company Directory Entries. Returns contact information on corporate users of federated accounts. Please note: 1. `User`, `DigitalUser`, `VirtualUser` and `FaxUser` types are returned as `User` type. 2. `ApplicationExtension` type is not returned. 3. Only extensions in `Enabled`, `Disabled` and `NotActivated` state are returned. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'directory.search': {
		riskLevel: 'read',
		description:
			'Search Company Directory Entries. Returns contact information on corporate users of federated accounts according to the specified filtering and ordering. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Heavy.',
	},
	'emergencyLocations.create': {
		riskLevel: 'destructive',
		description:
			'Add Emergency Location. Creates a new emergency response location for a company. Emergency addresses decide where 911 dispatches help. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'emergencyLocations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Emergency Location. Deletes the specified emergency response location. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'emergencyLocations.get': {
		riskLevel: 'read',
		description:
			'Get Emergency Location. Returns emergency response location by ID. Available for Admin users only. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Light.',
	},
	'emergencyLocations.list': {
		riskLevel: 'read',
		description:
			'List Emergency Locations. Returns emergency response locations for the current account. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'emergencyLocations.update': {
		riskLevel: 'destructive',
		description:
			'Update Emergency Location. Updates the specified emergency response location. Emergency addresses decide where 911 dispatches help. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'events.create': {
		riskLevel: 'write',
		description:
			'Create Event. Creates a new calendar event. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'events.createForGroup': {
		riskLevel: 'destructive',
		description:
			'Create Event by Group ID. Creates a new calendar event within the specified group. The event is posted to the group for every member. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Event. Deletes the specified calendar event. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Get Event. Returns the specified calendar event(s) by ID(s). App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'List User Events. Returns all calendar events created by the current user. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'events.listForGroup': {
		riskLevel: 'read',
		description:
			'List Group Events. Returns a list of calendar events available for the current user within the specified group. Users can only see their personal tasks and public tasks. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'events.update': {
		riskLevel: 'write',
		description:
			'Update Event. Updates the specified calendar event. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'extensions.create': {
		riskLevel: 'destructive',
		description:
			'Create Extension. Creates an extension. It creates a user; `password`/`ivrPin` set credentials and the welcome email can go out. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'extensions.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete User Extensions. Deletes user extension(s) and either keeps or destroys the assets - numbers and devices. Multiple extensions can be deleted with a single API call. Please note: This API cannot be tested on Sandbox. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'extensions.get': {
		riskLevel: 'read',
		description:
			'Get Extension. Returns basic information about a particular extension of an account. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'extensions.getBusinessHours': {
		riskLevel: 'read',
		description:
			"Get User Business Hours. Returns the user business hours schedule. Business hours (and After hours - all the remaining time) schedules are commonly used for setting call handling rules - `business-hours-rule` and `after-hours-rule` correspondingly. Please note: If the user business hours are set to 'Custom hours' then a particular schedule is returned; however if set to '24 hours/7 days a week' the schedule will be empty. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.",
	},
	'extensions.getCallerId': {
		riskLevel: 'read',
		description:
			'Get Extension Caller ID. Returns information on an outbound caller ID of an extension. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'extensions.getConferencing': {
		riskLevel: 'read',
		description:
			'Get User Conferencing Settings. Returns information on Free Conference Calling (FCC) feature for a given extension. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'extensions.getNotificationSettings': {
		riskLevel: 'read',
		description:
			'Get Notification Settings. Returns notification settings for the current extension. Knowledge Article: User Settings - Set Up Message Notifications. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'extensions.getUpdateTask': {
		riskLevel: 'read',
		description:
			'Get Extension Update Task Status. Returns a status of a task to update multiple extensions. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Light.',
	},
	'extensions.getVideoConfiguration': {
		riskLevel: 'read',
		description:
			'Get User Video Configuration. Returns information about video configuration settings of the current user. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'extensions.list': {
		riskLevel: 'read',
		description:
			'List Extensions. Returns the list of extensions created for a particular account. All types of extensions are included in this list. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'extensions.listFeatures': {
		riskLevel: 'read',
		description:
			'Get User Features. Returns a list of supported features and the information on their availability for the current extension. Particular feature(s) can be checked by providing `featureId` query parameter. Multiple values are supported in the format: `?featureId=Feature1&featureId=Feature2`. To get only available features in order to decrease response size, `availableOnly=true` query param can be specified. If a feature is available for the current user, `"available": true` is returned in response for the record with the corresponding feature ID. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'extensions.listGrants': {
		riskLevel: 'read',
		description:
			'List Extension Grants. Returns the list of extensions with information on grants given to the current extension regarding them. Currently the list of grants include: picking up a call, monitoring, calling or receiving a call on behalf of somebody, call delegation and calling paging groups. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'extensions.listPhoneNumbers': {
		riskLevel: 'read',
		description:
			'Get Extension Phone Number List. Returns the list of phone numbers that are used by a particular extension, can be filtered by the phone number type. The returned list contains all numbers which are directly mapped to the given extension. Plus the features and company-level numbers that may be used when performing different operations on behalf of this extension. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'extensions.provisionUsers': {
		riskLevel: 'destructive',
		description:
			'Create Multiple User Extensions. Creates multiple user extensions with BYOD (customer provided) devices. If "extensionNumber" is not specified, the next available extension number will be assigned. It creates users (licensed, billed) and, with `sendWelcomeEmail`, emails them. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'extensions.update': {
		riskLevel: 'destructive',
		description:
			'Update Extension. Updates the user settings. `status`, `password`, `ivrPin` and `transition.sendWelcomeEmail` change access and send email. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'extensions.updateBusinessHours': {
		riskLevel: 'destructive',
		description:
			"Update User Business Hours. Updates the user business hours schedule. It changes when the user's after-hours call rules apply. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.",
	},
	'extensions.updateCallerId': {
		riskLevel: 'destructive',
		description:
			'Update Extension Caller ID. Updates outbound caller ID information of an extension. It changes the number people see when the user calls or texts. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'extensions.updateConferencing': {
		riskLevel: 'write',
		description:
			'Update User Conferencing Settings. Updates the default conferencing number for the current extension. The number can be selected from conferencing numbers of the current extension. Updates the setting, allowing participants join the conference before host. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'extensions.updateMany': {
		riskLevel: 'destructive',
		description:
			'Update Multiple Extensions. Updates multiple extensions at once. Maximum 500 extensions can be updated per request. It changes status, credentials and contact data of many users at once. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Heavy.',
	},
	'extensions.updateNotificationSettings': {
		riskLevel: 'destructive',
		description:
			'Update Notification Settings. Updates notification settings for the current extension. Knowledge Article: User Settings - Set Up Message Notifications. It sets the email addresses and phones that get voicemails, faxes and texts. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'favoriteContacts.list': {
		riskLevel: 'read',
		description:
			'List Favorite Contacts. Returns the list of favorite contacts of the current extension. Favorite contacts include both company contacts (extensions) and personal contacts (address book records). Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadContacts. Rate limit group: Light.',
	},
	'favoriteContacts.replace': {
		riskLevel: 'write',
		description:
			'Update Favorite Contact List. Updates the list of favorite contacts of the current extension. Favorite contacts include both company contacts (extensions) and personal contacts (address book records).Please note: Currently personal address book size is limited to 10 000 contacts. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: Contacts. Rate limit group: Medium.',
	},
	'fax.listCoverPages': {
		riskLevel: 'read',
		description:
			'List Fax Cover Pages. Returns fax cover pages available for the current extension. Rate limit group: Light.',
	},
	'fax.send': {
		riskLevel: 'destructive',
		description:
			'Create Fax Message. Creates and sends/re-sends a fax message. Re-send can be implemented if sending has failed. Fax attachment size (both single and total) is limited to 50Mb. RingCentral dials the recipients and sends the fax, billed to the account. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: Faxes. Rate limit group: Heavy.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Upload File. Posts a file. The file (and its text) is posted to the chat for every member. App permission: TeamMessaging. Rate limit group: Heavy.',
	},
	'forwardingNumbers.create': {
		riskLevel: 'destructive',
		description:
			'Create Forwarding Number. Adds a new forwarding number to the forwarding number list. Calls can ring the new number. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'forwardingNumbers.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Forwarding Number. Deletes a forwarding number from the forwarding number list by its ID. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'forwardingNumbers.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete Forwarding Numbers. Deletes multiple forwarding numbers from the forwarding number list by IDs. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'forwardingNumbers.get': {
		riskLevel: 'read',
		description:
			'Get Forwarding Number. Returns a specific forwarding number. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'forwardingNumbers.list': {
		riskLevel: 'read',
		description:
			'List Forwarding Numbers. Returns the list of extension phone numbers used for call forwarding and call flip. The returned list contains all the extension phone numbers used for call forwarding and call flip. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'forwardingNumbers.update': {
		riskLevel: 'destructive',
		description:
			'Update Forwarding Number. Updates the existing forwarding number from the forwarding number list. It changes a number calls ring. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'highVolumeSms.getBatch': {
		riskLevel: 'read',
		description:
			'Get A2P SMS Batch. Returns information on a message batch. Pass `~` as `accountId` for the account the token belongs to. App permission: A2PSMS. Rate limit group: Light.',
	},
	'highVolumeSms.getMessage': {
		riskLevel: 'read',
		description:
			'Get A2P SMS. Returns the details of an A2P SMS message by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: A2PSMS. Rate limit group: Light.',
	},
	'highVolumeSms.getStatuses': {
		riskLevel: 'read',
		description:
			'List A2P SMS Statuses. Retrieves a set of message counts by message status and error codes filtered by dates, batchId and message direction. Pass `~` as `accountId` for the account the token belongs to. App permission: A2PSMS. Rate limit group: Light.',
	},
	'highVolumeSms.listBatches': {
		riskLevel: 'read',
		description:
			'List A2P SMS Batches. Returns the list of A2P batches sent from the current account. The list can be filtered by message batch ID and/or from phone number. Pass `~` as `accountId` for the account the token belongs to. App permission: A2PSMS. Rate limit group: Light.',
	},
	'highVolumeSms.listMessages': {
		riskLevel: 'read',
		description:
			'List A2P SMS Messages. Returns the list of outbound/inbound A2P messages sent from/to A2P phone numbers of the current account. The list can be filtered by message batch ID and/or phone number. Pass `~` as `accountId` for the account the token belongs to. App permission: A2PSMS. Rate limit group: Light.',
	},
	'highVolumeSms.listOptOuts': {
		riskLevel: 'read',
		description:
			'List Opted Out Numbers. Returns the list of numbers opted out from the account. The list can be filtered by `to`/`from` phone number query parameters. Specifying `text/csv` in the `Accept` header lets download the data in the CSV format. Pass `~` as `accountId` for the account the token belongs to. App permission: A2PSMS. Rate limit group: Light.',
	},
	'highVolumeSms.sendBatch': {
		riskLevel: 'destructive',
		description:
			'Send A2P SMS. Allows to send high volume of A2P (Application-to-Person) SMS messages (in message batches). Only phone number with the `A2PSmsSender` feature can be used as a sender. RingCentral sends every message in the batch (High Volume SMS, billed per message). Pass `~` as `accountId` for the account the token belongs to. App permission: A2PSMS. Rate limit group: Light.',
	},
	'highVolumeSms.updateOptOuts': {
		riskLevel: 'destructive',
		description:
			'Add Opt-In/Out Numbers. Adds multiple opt-outs and/or opt-ins for the specified sender number and a set of recipient numbers. Changing opt-outs decides whether numbers receive High Volume SMS again. Pass `~` as `accountId` for the account the token belongs to. App permission: A2PSMS. Rate limit group: Light.',
	},
	'incomingWebhooks.activate': {
		riskLevel: 'destructive',
		description:
			'Activate Webhook. Activates a webhook by ID. An active incoming webhook lets anyone with its link post into the group. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'incomingWebhooks.create': {
		riskLevel: 'destructive',
		description:
			'Create Webhook in Group. Creates a new webhook. The result has the public link that posts into the group without signing in. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'incomingWebhooks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Webhook. Deletes a webhook by ID. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'incomingWebhooks.get': {
		riskLevel: 'destructive',
		description:
			'Get Webhook. Returns webhooks(s) with the specified id(s). The result has the public link that posts into the group without signing in. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'incomingWebhooks.list': {
		riskLevel: 'destructive',
		description:
			'List Webhooks. Returns the list of all webhooks associated with the current account. The results have the public links that post into the groups without signing in. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'incomingWebhooks.listForGroup': {
		riskLevel: 'destructive',
		description:
			'List Webhooks in Group. Returns webhooks which are available for the current user by group ID. The results have the public links that post into the group without signing in. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'incomingWebhooks.suspend': {
		riskLevel: 'write',
		description:
			'Suspend Webhook. Suspends a webhook by ID. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'ivrMenus.create': {
		riskLevel: 'destructive',
		description:
			'Create IVR Menu. Creates a company IVR menu. IVR menus decide where callers to the number are sent. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'ivrMenus.get': {
		riskLevel: 'read',
		description:
			'Get IVR Menu. Returns a company IVR menu by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'ivrMenus.list': {
		riskLevel: 'read',
		description:
			'Get IVR Menu list. Returns a company IVR menus. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'ivrMenus.update': {
		riskLevel: 'destructive',
		description:
			'Update IVR Menu. Updates a company IVR menu by ID. IVR menus decide where callers to the number are sent. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'ivrPrompts.delete': {
		riskLevel: 'destructive',
		description:
			'Delete IVR Prompt. Deletes an IVR prompt by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'ivrPrompts.download': {
		riskLevel: 'read',
		description:
			'Get IVR Prompt Content. Returns media content of an IVR prompt by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Heavy.',
	},
	'ivrPrompts.get': {
		riskLevel: 'read',
		description:
			'Get IVR Prompt. Returns an IVR prompt by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'ivrPrompts.list': {
		riskLevel: 'read',
		description:
			'List IVR Prompts. Returns the list of IVR prompts. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'ivrPrompts.update': {
		riskLevel: 'write',
		description:
			'Update IVR Prompt. Updates an IVR prompt by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'ivrPrompts.upload': {
		riskLevel: 'write',
		description:
			'Create IVR Prompts. Creates an IVR prompt. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'locationUpdates.assignDevices': {
		riskLevel: 'destructive',
		description:
			'Enable Automatic Location Updates Feature. Enables or disables Automatic Location Updates feature for the specified common phones. Automatic location updates decide the emergency address 911 receives. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'locationUpdates.assignUsers': {
		riskLevel: 'destructive',
		description:
			'Enable Automatic Location Updates for Users. Enables or disables Automatic Location Updates feature for multiple account users. Automatic location updates decide the emergency address 911 receives. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'locationUpdates.getTask': {
		riskLevel: 'read',
		description:
			"Get Emergency Map Configuration Task. Returns results of the task created within the frame of Automatic Location Updates feature. Currently four task types are supported: 'Wireless Points Bulk Create', 'Wireless Points Bulk Update', 'Switches Bulk Create', 'Switches Bulk Update'. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Light.",
	},
	'locationUpdates.listDevices': {
		riskLevel: 'read',
		description:
			'List Devices. Returns a list of common devices with their status of Automatic Location Updates feature. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'locationUpdates.listUsers': {
		riskLevel: 'read',
		description:
			'List Users. Returns a list of users with their status of Automatic Location Updates feature. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'messageExports.create': {
		riskLevel: 'write',
		description:
			'Create Message Store Report. Creates a task to collect all account messages within the specified time interval. Maximum number of simultaneous tasks per account is 2. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadMessages. Rate limit group: Heavy.',
	},
	'messageExports.get': {
		riskLevel: 'read',
		description:
			'Get Message Store Report Task. Returns the current status of a task on report creation. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadMessages. Rate limit group: Heavy.',
	},
	'messageExports.getArchive': {
		riskLevel: 'read',
		description:
			'Get Message Store Report Archive. Returns the created report with message data not including attachments. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadMessages. Rate limit group: Heavy.',
	},
	'messageStoreSettings.get': {
		riskLevel: 'read',
		description:
			'Get Message Store Configuration. Returns message store settings. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Light.',
	},
	'messageStoreSettings.update': {
		riskLevel: 'destructive',
		description:
			'Update Message Store Configuration. Updates message store settings. A shorter `retentionPeriod` deletes older messages for the whole account. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Light.',
	},
	'messages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Message. Deletes message(s) by the given message ID(s). The first call of this method transfers the message to the 'Delete' status. The second call transfers the deleted message to the 'Purged' status. If it is required to make the message 'Purged' immediately (from the first call), then set the query parameter purge to `true`. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditMessages. Rate limit group: Medium.",
	},
	'messages.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Conversation. Deletes conversation(s) by conversation ID(s). Batch request is supported, max number of IDs passed as query/path parameters is 50. Alternative syntax is supported - user conversations can be deleted by passing multiple IDs in request body as an array of string, max number of conversation IDs passed in request body is 100. In this case asterisk is used in the path instead of IDs. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditMessages. Rate limit group: Medium.',
	},
	'messages.downloadAttachment': {
		riskLevel: 'read',
		description:
			'Get Message Attachment Content. Returns media content of a message attachment. The content is typically an audio file (`audio/mpeg` or `audio/wav`) for voicemails, TIFF or PDF for faxes and image/audio/video for MMS. This API must be called via media API entry point, e.g. https://media.ringcentral.com. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadMessages. Rate limit group: Medium.',
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Get Message(s). Returns an individual message record or multiple records by the given message ID(s). The length of inbound messages is unlimited. Bulk syntax is supported. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadMessages. Rate limit group: Light.',
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'List Messages. Returns a list of messages from an extension mailbox. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadMessages. Rate limit group: Light.',
	},
	'messages.patch': {
		riskLevel: 'write',
		description:
			"Patch Message(s). Patches message(s) by ID(s). Currently, only updating the `readStatus` and restoring deleted messages are supported through this method. For changing status of a message send `readStatus` set to either 'Read' or 'Unread' in request. It is possible to restore a message and its attachments (if message status is 'Deleted') by sending `availability` attribute set to 'Alive' in request body. If a message is already in 'Purged' state then its attachments cannot be restored and the message itself is about to be physically deleted. Bulk syntax (both traditional and alternative one) is supported. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditMessages. Rate limit group: Medium.",
	},
	'messages.sync': {
		riskLevel: 'read',
		description:
			'Sync Messages. Synchronizes messages. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadMessages. Rate limit group: Light.',
	},
	'messages.update': {
		riskLevel: 'write',
		description:
			'Update Message(s). Updates message(s) by their ID(s). Currently, only the `readStatus` can be updated using this method. Bulk syntax is supported, max number of IDs passed as query/path parameters is 50. Alternative bulk syntax is also supported - user messages can be updated by passing multiple IDs in request body as an array of string, max number of IDs passed in the body is 1000. In this case asterisk is used in the path instead of IDs. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditMessages. Rate limit group: Medium.',
	},
	'networks.create': {
		riskLevel: 'destructive',
		description:
			'Create Network. Creates a new network in a corporate ethernet map for assignment of emergency addresses to network access points. Network maps decide the emergency address 911 receives for calls from it. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'networks.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Network. Deletes network(s) in a corporate ethernet map for Automatic Location Updates feature. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'networks.get': {
		riskLevel: 'read',
		description:
			'Get Network. Returns the specified network with emergency addresses assigned to the current account. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'networks.list': {
		riskLevel: 'read',
		description:
			'Get Network Map. Returns a corporate network map with emergency addresses assigned to the current account. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'networks.update': {
		riskLevel: 'destructive',
		description:
			'Update Network. Updates a network in a corporate ethernet map for assignment of emergency addresses to network access points. Network maps decide the emergency address 911 receives for calls from it. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'notes.create': {
		riskLevel: 'write',
		description:
			'Create Note. Creates a new note in the specified chat. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'notes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Note. Deletes the specified note. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'notes.get': {
		riskLevel: 'read',
		description:
			'Get Note. Returns the specified note(s). It is possible to fetch up to 50 notes per request. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'List Notes. Returns the list of chat notes. App permission: TeamMessaging. Rate limit group: Heavy.',
	},
	'notes.lock': {
		riskLevel: 'write',
		description:
			'Lock Note. Locks a note providing the user with the unique write access for 5 hours. App permission: TeamMessaging. Rate limit group: Light.',
	},
	'notes.publish': {
		riskLevel: 'destructive',
		description:
			'Publish Note. Publishes a note making it visible to other users. Publishing shows the note to every member of the chat. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'notes.unlock': {
		riskLevel: 'write',
		description:
			'Unlock Note. Unlocks a note letting other users edit this note. Once the note is locked (by another user) it cannot be unlocked during 5 hours since the lock datetime. App permission: TeamMessaging. Rate limit group: Light.',
	},
	'notes.update': {
		riskLevel: 'write',
		description:
			'Update Note. Edits a note. Notes can be edited by any user if posted to a chat. the user belongs to. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'pagerMessages.send': {
		riskLevel: 'destructive',
		description:
			'Create Internal Text Message. Creates and sends an internal text message (company pager message). RingCentral delivers the pager message to the other extensions. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: InternalMessages. Rate limit group: Medium.',
	},
	'pagingGroups.assignMembers': {
		riskLevel: 'destructive',
		description:
			'Assign Paging Group Users and Devices. Adds and/or removes paging group users and devices. It changes who can page and who is paged. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'pagingGroups.listDevices': {
		riskLevel: 'read',
		description:
			'Get Paging Group Devices. Returns a list of paging devices assigned to this group. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'pagingGroups.listUsers': {
		riskLevel: 'read',
		description:
			'Get Paging Group Users. Returns a list of users allowed to page this group. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'permissions.check': {
		riskLevel: 'read',
		description:
			'Check User Permission. Checks if a certain user permission is activated for a particular extension. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. Rate limit group: Light.',
	},
	'permissions.get': {
		riskLevel: 'read',
		description:
			'Get Permission. Returns a user permission by ID. Rate limit group: Light.',
	},
	'permissions.getCategory': {
		riskLevel: 'read',
		description:
			'Get Permission Category. Returns a permission category by ID. Rate limit group: Light.',
	},
	'permissions.getProfile': {
		riskLevel: 'read',
		description:
			'Get Authorization Profile. Returns a list of user permissions granted at authorization procedure. Please note: Some permissions may be restricted by extension type. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. Rate limit group: Medium.',
	},
	'permissions.list': {
		riskLevel: 'read',
		description:
			'List Permissions. Returns a list of extension user permissions. Rate limit group: Light.',
	},
	'permissions.listCategories': {
		riskLevel: 'read',
		description:
			'List Permission Categories. Returns a list of permission categories. Rate limit group: Light.',
	},
	'phoneNumbers.addMany': {
		riskLevel: 'destructive',
		description:
			'Add Numbers to Inventory. Adds phone numbers to the account Inventory as unassigned. Currently, we support the following values: `Inventory`, `InventoryPartnerBusinessMobileNumber` and `PartnerBusinessMobileNumber`. Later we may support some other values like `ForwardedNumber`, etc. It adds numbers to the account inventory, which RingCentral bills. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'phoneNumbers.assign': {
		riskLevel: 'destructive',
		description:
			'Assign Phone Number. Assigns or reassigns a phone number as a company or extension number. Assign scenarios supported: from Inventory to a company number; from Inventory to an extension number. Reassign scenarios supported: from an extension to another extension; from an extension to a company number; from a company number to an extension. It decides which extension a phone number rings. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'phoneNumbers.deleteMany': {
		riskLevel: 'destructive',
		description:
			'Delete Numbers from Inventory. This method can only delete numbers that meet one of the following requirements: numbers that have `"usageType": "Inventory"` `"Forwarded"` numbers `"Forwarded Company"` numbers In other words, this method will not delete numbers which are in use on the account - extension direct numbers, main number, etc. It is possible to indicate phone numbers to be deleted using their IDs or exact string values in e.164 format. However, the same lookup method (by ID or by value) must be used for all numbers within the same API call. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'phoneNumbers.getAddTask': {
		riskLevel: 'read',
		description:
			'Get Add Numbers Task Results. Returns the result of asynchronous operation which adds phone numbers to the account Inventory. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'phoneNumbers.list': {
		riskLevel: 'read',
		description:
			'List Account Phone Numbers. Returns the list of phone numbers assigned to RingCentral customer account. Both company-level and extension-level numbers are returned. Conferencing numbers, hot desk and ELIN numbers are not returned. App permission: ReadAccounts. Rate limit group: Heavy.',
	},
	'phoneNumbers.parse': {
		riskLevel: 'read',
		description:
			'Parse Phone Number(s). Returns one or more parsed and/or formatted phone numbers that are passed as strings. Rate limit group: Light.',
	},
	'phoneNumbers.replace': {
		riskLevel: 'destructive',
		description:
			"Replace Phone Number. Replaces (swaps) phone numbers from Inventory with the main, company, direct or company fax numbers. This method is used to replace temporary numbers when the porting process is complete. It moves the number's calls and texts to a different number. App permission: EditAccounts. Rate limit group: Medium.",
	},
	'posts.create': {
		riskLevel: 'destructive',
		description:
			'Create Post. Creates a post in the chat specified in path. Any mention can be added within the `text` attribute of the request body in .md format - `!:Type`, where `type` is one of (Person, Team, File, Note, Task, Event, Link, Card) and `id` is a unique identifier of the mentioned object of the specified type. Attachments of the following types (File, Card, Event, Note) can also be added to a post by passing type and ID of attachment(s) in request body. The post appears in the chat for every member. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Post. Deletes the specified post from the chat. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'posts.get': {
		riskLevel: 'read',
		description:
			'Get Post. Returns information about the specified post. App permission: TeamMessaging. Rate limit group: Light.',
	},
	'posts.list': {
		riskLevel: 'read',
		description:
			'List Posts. Returns a list of posts from the specified chat. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'posts.update': {
		riskLevel: 'destructive',
		description:
			'Update Post. Updates a specific post within a chat. The edit is shown to every member of the chat. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'presence.get': {
		riskLevel: 'read',
		description:
			'Get User Presence Status. Returns the presence status of an extension or several extensions by their ID(s). The `presenceStatus` is returned as Offline (the parameters `telephonyStatus`, `message`, `userStatus` and `dndStatus` are not returned at all) for the following extension types: Department/Announcement Only/Take Messages Only (Voicemail)/Fax User/Paging Only Group/Shared Lines Group/IVR Menu/Application Extension/Park Location. If the user requests his/her own presence status, the response contains actual presence status even if the status publication is turned off. Batch request syntax is supported. For batch requests the number of extensions in one request is limited to 30. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadPresence. Rate limit group: Light.',
	},
	'presence.getUnified': {
		riskLevel: 'read',
		description:
			"Get Unified Presence. Returns the unified presence status of the requested user(s). The set of parameters returned by this method differs whether you return the requester's presence or any other user presence. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadPresence. Rate limit group: Medium.",
	},
	'presence.listCallQueues': {
		riskLevel: 'read',
		description:
			"Get Agent’s Call Queue Presence. Returns a list of agent's call queues with the agent presence status (per queue). Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadPresence. Rate limit group: Light.",
	},
	'presence.listCompany': {
		riskLevel: 'read',
		description:
			'Get User Presence Status List. Returns presence status of all extensions of an account. Please note: The presenceStatus is returned as Offline (the parameters telephonyStatus, message, userStatus and dndStatus are not returned at all) for the following extension types: Department, Announcement Only, Voicemail (Take Messages Only), Fax User, Paging Only Group, Shared Lines Group, IVR Menu, Application Extension. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadPresence. Rate limit group: Heavy.',
	},
	'presence.update': {
		riskLevel: 'destructive',
		description:
			'Update User Presence Status. Updates user-defined extension presence status, status message and DnD status by extension ID. Supported for regular User extensions only. The extension types listed do not support presence status: Department, Announcement Only, Take Messages Only (Voicemail), Fax User, Paging Only Group, Shared Lines Group, IVR Menu, Application Extension. It can turn on Do Not Disturb, which stops calls reaching the user. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditPresence. Rate limit group: Medium.',
	},
	'presence.updateCallQueues': {
		riskLevel: 'destructive',
		description:
			'Update Call Queue Presence. Updates availability of the agent for the call queues. It changes which queues ring the user. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditPresence. Rate limit group: Medium.',
	},
	'presence.updateUnified': {
		riskLevel: 'destructive',
		description:
			'Update Unified Presence. Updates the unified presence for the current user specified in path. It can turn on Do Not Disturb, which stops calls reaching the user. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditPresence. Rate limit group: Medium.',
	},
	'profileImage.delete': {
		riskLevel: 'destructive',
		description:
			'Delete User Profile Image. Deletes the user profile image. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'profileImage.download': {
		riskLevel: 'read',
		description:
			'Get User Profile Image. Returns a profile image of an extension. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'profileImage.downloadScaled': {
		riskLevel: 'read',
		description:
			'Get Scaled Profile Image. Returns the scaled profile image of an extension. This API must be called via media API entry point, e.g. https://media.ringcentral.com. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'profileImage.update': {
		riskLevel: 'write',
		description:
			'Update User Profile Image. Updates the extension profile image. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Heavy.',
	},
	'profileImage.upload': {
		riskLevel: 'write',
		description:
			'Upload User Profile Image. Uploads the extension profile image. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Heavy.',
	},
	'ringOut.call': {
		riskLevel: 'destructive',
		description:
			'Make RingOut Call. Makes a 2-legged RingOut call. RingCentral calls the `from` number, then connects it to the `to` number (a real, billed call). Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: RingOut. Rate limit group: Heavy.',
	},
	'ringOut.cancel': {
		riskLevel: 'destructive',
		description:
			'Cancel RingOut Call. Cancels a 2-legged RingOut call. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: RingOut. Rate limit group: Heavy.',
	},
	'ringOut.get': {
		riskLevel: 'read',
		description:
			'Get RingOut Call Status. Returns a status of a 2-legged RingOut call. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: RingOut. Rate limit group: Light.',
	},
	'roles.assignDefaultToUser': {
		riskLevel: 'destructive',
		description:
			"Assign Default Role. Assigns the default role to the currently logged-in user extension. It replaces the user's roles with the default role. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: RoleManagement. Rate limit group: Medium.",
	},
	'roles.assignMany': {
		riskLevel: 'destructive',
		description:
			"Assign Multiple User Roles. Assigns multiple user roles. It grants or removes the role's permissions for the users. Pass `~` as `accountId` for the account the token belongs to. App permission: RoleManagement. Rate limit group: Heavy.",
	},
	'roles.create': {
		riskLevel: 'destructive',
		description:
			'Create Custom Role. Creates a custom user role. Roles grant permissions to the users they are assigned to. Pass `~` as `accountId` for the account the token belongs to. App permission: RoleManagement. Rate limit group: Medium.',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Custom Role. Deletes a custom user role by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: RoleManagement. Rate limit group: Medium.',
	},
	'roles.get': {
		riskLevel: 'read',
		description:
			'Get User Role. Returns a user role assigned to the current account. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'roles.getDefault': {
		riskLevel: 'read',
		description:
			'Get Default User Role. Returns the default user role of the current account. Pass `~` as `accountId` for the account the token belongs to. App permission: RoleManagement. Rate limit group: Light.',
	},
	'roles.getStandard': {
		riskLevel: 'read',
		description:
			'Get Standard User Role. Returns a standard user role by ID. Rate limit group: Light.',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			'List Company User Roles. Returns a list of account user roles. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'roles.listAssignable': {
		riskLevel: 'read',
		description:
			'List Assignable Roles. Returns a list of roles which can be assigned to a given extension. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: RoleManagement. Rate limit group: Medium.',
	},
	'roles.listAssigned': {
		riskLevel: 'read',
		description:
			'List Company Assigned Roles. Returns a list of roles assigned to the current account. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'roles.listForUser': {
		riskLevel: 'read',
		description:
			'List User Assigned Roles. Returns a list of roles assigned to the current extension. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'roles.listStandard': {
		riskLevel: 'read',
		description:
			'List Standard User Roles. Returns a list of standard user roles. Rate limit group: Light.',
	},
	'roles.setDefault': {
		riskLevel: 'destructive',
		description:
			"Set Default User Role. Updates the account default user role. New users get the default role's permissions. Pass `~` as `accountId` for the account the token belongs to. App permission: RoleManagement. Rate limit group: Medium.",
	},
	'roles.update': {
		riskLevel: 'destructive',
		description:
			'Update User Role. Updates a user role assigned to the current account by ID. It changes the permissions of every user with the role. Pass `~` as `accountId` for the account the token belongs to. App permission: RoleManagement. Rate limit group: Medium.',
	},
	'roles.updateForUser': {
		riskLevel: 'destructive',
		description:
			'Update User Assigned Roles. Updates a list of roles assigned to the current user. It changes which roles (permissions) the user has. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: RoleManagement. Rate limit group: Medium.',
	},
	'scim.getProviderConfig': {
		riskLevel: 'read',
		description:
			'Get Provider Config. Returns SCIM service provider configuration. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'scim.getResourceType': {
		riskLevel: 'read',
		description:
			'Get Resource Type. Returns resource type by ID. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'scim.getSchema': {
		riskLevel: 'read',
		description:
			'Get Schema. Returns SCIM schema. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'scim.listResourceTypes': {
		riskLevel: 'read',
		description:
			'List Resource Types. Returns the list of supported SCIM resource types. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'scim.listSchemas': {
		riskLevel: 'read',
		description:
			'List Schemas. Returns the list of schemas. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'scimUsers.create': {
		riskLevel: 'destructive',
		description:
			'Create User. Creates a new user. It creates a licensed user through SCIM provisioning. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'scimUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete User. Deletes a user. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'scimUsers.get': {
		riskLevel: 'read',
		description:
			'Get User. Returns a user by ID. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'scimUsers.list': {
		riskLevel: 'read',
		description:
			'Search/List Users. Returns the list of users satisfying search criteria. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'scimUsers.patch': {
		riskLevel: 'destructive',
		description:
			"Update/Patch User. Updates a user (partial update). It changes the user's profile, including `active` (sign-in access). App permission: EditAccounts. Rate limit group: Heavy.",
	},
	'scimUsers.replace': {
		riskLevel: 'destructive',
		description:
			"Update/Replace User. Updates a user. It replaces the user's profile, including `active` (sign-in access). App permission: EditAccounts. Rate limit group: Heavy.",
	},
	'scimUsers.search': {
		riskLevel: 'read',
		description:
			'Search/List Users. Returns the list of users satisfying search criteria. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'sites.assignMembers': {
		riskLevel: 'destructive',
		description:
			'Edit Sites. Assigns multiple sites to an account specified in path. It moves users and devices between sites (their site settings apply). Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'sites.create': {
		riskLevel: 'write',
		description:
			'Create Site. Creates a site for the specified account. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'sites.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Site. Deletes a site specified in path. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Light.',
	},
	'sites.get': {
		riskLevel: 'read',
		description:
			'Get Site. Returns a site by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'sites.getIvrSettings': {
		riskLevel: 'read',
		description:
			'Get Site IVR Settings. Returns IVR settings for a site specified in path. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'sites.list': {
		riskLevel: 'read',
		description:
			'List Sites. Returns a list of sites for the specified account. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'sites.listAdministered': {
		riskLevel: 'read',
		description:
			'List User Administered Sites. Returns a list of sites administered by the current user. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'sites.listMembers': {
		riskLevel: 'read',
		description:
			'List Site Members. Returns members of a site specified in path. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'sites.update': {
		riskLevel: 'destructive',
		description:
			"Update Site. Updates a site specified in path. It can change the site's caller ID, hours and routing. Pass `~` as `accountId` for the account the token belongs to. App permission: EditExtensions. Rate limit group: Light.",
	},
	'sites.updateAdministered': {
		riskLevel: 'destructive',
		description:
			'Update User Administered Sites. Updates the sites administered by the current user. Please note: Only IDs of records are used for update. It changes which sites the user can administer. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'sites.updateIvrSettings': {
		riskLevel: 'destructive',
		description:
			"Update Site IVR Settings. Updates IVR settings for a site specified in path. It changes where the site's calls go. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.",
	},
	'sms.send': {
		riskLevel: 'destructive',
		description:
			'Send SMS. Creates and sends a new text message or multiple messages. You can send SMS messages simultaneously to different recipients up to 40 requests per minute; this limitation is relevant for all client applications. Sending and receiving SMS is available for Toll-Free Numbers within the USA. You can send up to 10 attachments in a single MMS message; the size of all attachments linked is limited up to 1500000 bytes. RingCentral sends the SMS to the recipients and bills it to the account. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: SMS. Rate limit group: Medium.',
	},
	'sms.sendMms': {
		riskLevel: 'destructive',
		description:
			'Send MMS. Creates and sends a new media message or multiple messages. Sending MMS messages simultaneously to different recipients is limited up to 50 requests per minute; relevant for all client applications. RingCentral sends the MMS (with attachments) to the recipients and bills it to the account. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: SMS. Rate limit group: Medium.',
	},
	'smsTemplates.create': {
		riskLevel: 'write',
		description:
			'Create User Message Template. Creates a user personal text message template. Maximum number of personal templates is 25 per user. Max length of the `body` property is 1000 symbols (2-byte UTF-16 encoded). Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'smsTemplates.delete': {
		riskLevel: 'destructive',
		description:
			'Delete User Message Template. Deletes a user personal text message template. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'smsTemplates.get': {
		riskLevel: 'read',
		description:
			'Get User Message Template. Returns a user personal text message template by ID. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'smsTemplates.list': {
		riskLevel: 'read',
		description:
			"List User Message Templates. Returns a list of user's personal text message templates. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.",
	},
	'smsTemplates.update': {
		riskLevel: 'write',
		description:
			'Update User Message Template. Updates a user personal text message template. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Medium.',
	},
	'socialContents.create': {
		riskLevel: 'destructive',
		description:
			'Create Content. Creates new content for use in discussions. This request is used to reply to already-posted content or to initiate a discussion. If authorized, the authenticated user will be used as the content author. Content will be created and pushed asynchronously to the channel. When the content is successfully pushed to the channel, the Content.Exported event will be reported. The account context of this request is determined by the RC Account Id associated with the access token provided in the Authorization header. Replying to customer content is usually possible unless the channel or conversation is read only. Composing content, on the contrary, depends on the channel itself. It sends the message to the customer on the social channel (WhatsApp, Facebook, ...). App permission: SocialMessaging. Rate limit group: Light.',
	},
	'socialContents.get': {
		riskLevel: 'read',
		description:
			'Get Content. Retrieves the content from the given id. App permission: SocialMessaging. Rate limit group: Light.',
	},
	'socialContents.list': {
		riskLevel: 'read',
		description:
			'List All Contents. List contents by creation date. The default creation order is descending. The account context of this request is determined by the RC Account Id associated with the access token provided in the Authorization header. The query parameters provided shall be considered an AND operation to filter the list. A query parameter not specified or a query parameter provided with no value is treated as not required for filtering the list. App permission: SocialMessaging. Rate limit group: Light.',
	},
	'socialIdentities.get': {
		riskLevel: 'read',
		description:
			'Get Identity. Renders an identity from given id. App permission: SocialMessaging. Rate limit group: Light.',
	},
	'socialIdentities.list': {
		riskLevel: 'read',
		description:
			'List All Identities. List identities by creation date. The default order is descending. The account context of this request is determined by the RC Account Id associated with the access token provided in the Authorization header. The query parameters provided shall be considered an AND operation to filter the list. A query parameter not specified or a query parameter provided with no value is treated as not required for filtering the list. App permission: SocialMessaging. Rate limit group: Light.',
	},
	'speakerEnrollments.create': {
		riskLevel: 'destructive',
		description:
			"Create Speaker Enrollment. Creates Enrollment for the provided Speaker. It stores a person's voice print (biometric data). App permission: AI. Rate limit group: Heavy.",
	},
	'speakerEnrollments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Speaker Enrollment. Delete The Enrollment for the provided Speaker. App permission: AI. Rate limit group: Heavy.',
	},
	'speakerEnrollments.get': {
		riskLevel: 'read',
		description:
			'Get Speaker Enrollment Status. Get The Status of Enrollment for the provided Speaker. App permission: AI. Rate limit group: Heavy.',
	},
	'speakerEnrollments.list': {
		riskLevel: 'read',
		description:
			'List Enrolled Speakers. Returns the List of Enrolled Speakers. App permission: AI. Rate limit group: Heavy.',
	},
	'speakerEnrollments.update': {
		riskLevel: 'destructive',
		description:
			"Update Speaker Enrollment. Add newer audio data to improve an existing speaker enrollment. It changes a person's stored voice print (biometric data). App permission: AI. Rate limit group: Heavy.",
	},
	'standardGreetings.get': {
		riskLevel: 'read',
		description:
			'Get Standard Greeting. Returns a standard greeting by ID. Rate limit group: Medium.',
	},
	'standardGreetings.list': {
		riskLevel: 'read',
		description:
			'List Standard Greetings. Returns the list of predefined standard greetings. Custom greetings recorded by user are not returned in response to this request. See Get Extension Custom Greetings. Rate limit group: Medium.',
	},
	'subscriptions.create': {
		riskLevel: 'destructive',
		description:
			"Create Subscription. This API allows client applications to register a new subscription so that it can be notified of events when they occur on the platform. A subscription relates to a set of events that a client application would like to be informed of and the delivery channel by which they will be notified of those events. How subscriptions are established depends upon the notification channel the client application would like to use to receive the event notification. RingCentral sends the account's events (messages, calls, presence) to the address. Rate limit group: Medium.",
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Cancel Subscription. Cancels the existing subscription. Rate limit group: Medium.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Get Subscription. Returns the existing subscription by ID. Rate limit group: Light.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List Subscriptions. Returns a list of subscriptions created by the user for the current authorized client application. Rate limit group: Light.',
	},
	'subscriptions.renew': {
		riskLevel: 'destructive',
		description:
			"Renew Subscription. Renews the existing subscription (this request comes with empty body). Please note that `WebSocket` subscriptions are renewed automatically while websocket session is alive. It keeps the account's events going to the subscription's address. Rate limit group: Light.",
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			"Update Subscription. Updates the existing subscription. The client application can extend or narrow the list of events for which it receives notifications within the current subscription. If event filters are specified, calling this method modifies them for the existing subscription. The method also allows one to set an expiration time for the subscription itself. If parameters other than `events` and `expiresIn` are specified in the request they will be ignored. If the request body is empty then the specified subscription will be renewed without any event filter modifications and using the default expiration time. RingCentral sends the account's events (messages, calls, presence) to the address. Rate limit group: Medium.",
	},
	'switches.create': {
		riskLevel: 'destructive',
		description:
			'Create Switch. Creates a new switch in corporate map based on chassis ID and used for Automatic Locations Update feature. Switch maps decide the emergency address 911 receives for calls through it. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'switches.createMany': {
		riskLevel: 'destructive',
		description:
			'Create Multiple Switches. Creates multiple switches in corporate map. The maximum number of switches per request is 10 000; limitation for account is 10 000. Switch maps decide the emergency address 911 receives for calls through them. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'switches.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Switch. Deletes wireless switch(es) in a network configuration for Automatic Location Updates feature. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'switches.get': {
		riskLevel: 'read',
		description:
			'Get Switch. Returns the specified switch with the assigned emergency address. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'switches.list': {
		riskLevel: 'read',
		description:
			'List Account Switches. Returns a corporate map of configured network switches with the assigned emergency addresses for the logged-in account. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'switches.update': {
		riskLevel: 'destructive',
		description:
			'Update Switch. Updates switch. Partial update is not supported, all switch parameters should be specified. If null value is received or parameter is missing, its value is removed. Switch maps decide the emergency address 911 receives for calls through it. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'switches.updateMany': {
		riskLevel: 'destructive',
		description:
			'Update Multiple Switches. Updates multiple switches in corporate map. The maximum number of switches per request is 10 000; limitation for account is 10 000. Switch maps decide the emergency address 911 receives for calls through them. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'switches.validateMany': {
		riskLevel: 'read',
		description:
			'Validate Multiple Switches. Validates switches before creation or update. The maximum number of switches per request is 10 000. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'tasks.complete': {
		riskLevel: 'write',
		description:
			'Complete Task. Completes a task in the specified chat. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Create Task. Creates a task in the specified chat. The task is posted to the chat and its assignees are notified. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Task. Deletes the specified task. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description:
			'Get Task. Returns information about the specified task(s) by ID(s). App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'List Chat Tasks. Returns the list of tasks of the specified chat. App permission: TeamMessaging. Rate limit group: Heavy.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Update Task. Updates the specified task by ID. It can assign the task to people, who are notified. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'teamMessaging.getCompany': {
		riskLevel: 'read',
		description:
			'Get Company Info. Returns information about one or more companies by their IDs. App permission: TeamMessaging. Rate limit group: Light.',
	},
	'teamMessaging.getPerson': {
		riskLevel: 'read',
		description:
			'Get Person. Returns a user or multiple users by their ID(s). Batch request is supported. App permission: TeamMessaging. Rate limit group: Light.',
	},
	'teams.addMembers': {
		riskLevel: 'destructive',
		description:
			'Add Team Members. Adds members to the specified team. The people are added to the team and notified, and can read its history. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'teams.archive': {
		riskLevel: 'destructive',
		description:
			"Archive Team. Changes the status of the specified team to 'Archived'. The team closes for every member. App permission: TeamMessaging. Rate limit group: Medium.",
	},
	'teams.create': {
		riskLevel: 'destructive',
		description:
			'Create Team. Creates a team, and adds a list of people to the team. The members are added to the new team and notified; `public` shows it to the whole company. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete Team. Deletes the specified team. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'teams.get': {
		riskLevel: 'read',
		description:
			'Get Team. Returns information about the specified team. App permission: TeamMessaging. Rate limit group: Light.',
	},
	'teams.getEveryone': {
		riskLevel: 'read',
		description:
			'Get Everyone Chat. Returns information about "Everyone" chat (a company level chat which includes all employees). App permission: TeamMessaging. Rate limit group: Light.',
	},
	'teams.join': {
		riskLevel: 'write',
		description:
			'Join Team. Adds the current user to the specified team. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'teams.leave': {
		riskLevel: 'write',
		description:
			'Leave Team. Removes the current user from the specified team. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'List Teams. Returns the list of teams where the user is a member (both archived and active) combined with a list of public teams that can be joined by the current user. All records in response are sorted by creation time of a chat in ascending order. A team is a chat between 2 and more (unlimited number) participants assigned with specific name. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'teams.removeMembers': {
		riskLevel: 'destructive',
		description:
			'Remove Team Members. Removes members from the specified team. The people lose access to the team and its history. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'teams.unarchive': {
		riskLevel: 'destructive',
		description:
			"Unarchive Team. Changes the status of the specified team to 'Active'. The team reopens for every member. App permission: TeamMessaging. Rate limit group: Medium.",
	},
	'teams.update': {
		riskLevel: 'destructive',
		description:
			'Update Team. Updates the name and description of the specified team. `public` shows the team to everyone in the company. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'teams.updateEveryone': {
		riskLevel: 'destructive',
		description:
			'Update Everyone Chat. Updates "Everyone" chat information. It renames or redescribes the company-wide Everyone chat for all users. App permission: TeamMessaging. Rate limit group: Medium.',
	},
	'userEmergencyLocations.create': {
		riskLevel: 'destructive',
		description:
			'Create User Emergency Location. Creates a personal emergency response location for the current user. Emergency addresses decide where 911 dispatches help. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'userEmergencyLocations.delete': {
		riskLevel: 'destructive',
		description:
			'Delete User Emergency Location. Deletes a personal emergency response location by ID by the current user or admin. Multiple personal emergency response locations can be deleted by single API call. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'userEmergencyLocations.get': {
		riskLevel: 'read',
		description:
			'Get User Emergency Location. Returns a personal emergency response location for the current user. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'userEmergencyLocations.list': {
		riskLevel: 'read',
		description:
			'List User Emergency Locations. Returns a list of emergency response locations available for the particular extension. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'userEmergencyLocations.update': {
		riskLevel: 'destructive',
		description:
			'Update User Emergency Location. Updates a personal emergency response location by the current user or admin. Emergency addresses decide where 911 dispatches help. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditAccounts. Rate limit group: Light.',
	},
	'userGreetings.download': {
		riskLevel: 'read',
		description:
			'Get Extension Greeting Media Content. Returns extension-level greeting media contents. This API must be called via media API entry point, e.g. https://media.ringcentral.com. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Heavy.',
	},
	'userGreetings.get': {
		riskLevel: 'read',
		description:
			'Get Custom Greeting. Returns a custom user greeting by ID. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'userGreetings.upload': {
		riskLevel: 'write',
		description:
			'Create Custom User Greeting. Creates custom greeting for an extension user. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: EditExtensions. Rate limit group: Heavy.',
	},
	'userTemplates.get': {
		riskLevel: 'read',
		description:
			'Get User Template. Returns the user template by ID. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Light.',
	},
	'userTemplates.list': {
		riskLevel: 'read',
		description:
			'List User Templates. Returns the list of user templates for the current account. Pass `~` as `accountId` for the account the token belongs to. App permission: ReadAccounts. Rate limit group: Medium.',
	},
	'videoBridges.create': {
		riskLevel: 'write',
		description:
			'Create Bridge. Creates a new bridge for the user specified by accountId and extensionId identifiers. The request body should contain JSON object which describes properties of the new bridge. The bridge can be created by a user himself, his delegate or any user who has the Super Admin privilege. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: Video. Rate limit group: Heavy.',
	},
	'videoBridges.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Bridge. Deletes a bridge by bridgeId identifier. Deletion can only be done by bridge owner, his delegate or any user who has the Super Admin privilege. App permission: Video. Rate limit group: Medium.',
	},
	'videoBridges.get': {
		riskLevel: 'read',
		description:
			'Get Bridge. Returns a bridge by bridgeId identifier. App permission: Video. Rate limit group: Medium.',
	},
	'videoBridges.getByPstnPin': {
		riskLevel: 'read',
		description:
			'Search Bridge by PSTN PIN. Finds a bridge by Host or Participant PSTN PIN. App permission: Video. Rate limit group: Medium.',
	},
	'videoBridges.getByWebPin': {
		riskLevel: 'read',
		description:
			'Search Bridge by Web PIN. Finds a bridge by short identifier (Web PIN). Also it can be used to find a default bridge by the alias (personal meeting name). App permission: Video. Rate limit group: Medium.',
	},
	'videoBridges.getDefault': {
		riskLevel: 'read',
		description:
			"Get User's Default Bridge. Returns a default bridge (PMI) for the user specified by accountId and extensionId identifiers. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: Video. Rate limit group: Medium.",
	},
	'videoBridges.update': {
		riskLevel: 'write',
		description:
			'Update Bridge. Updates a bridge by bridgeId identifier. The request body should contain JSON object with updating properties. Update can only be done by bridge owner, his delegate or any user who has the Super Admin privilege. App permission: Video. Rate limit group: Medium.',
	},
	'videoDelegators.list': {
		riskLevel: 'read',
		description:
			'Get Delegators. Returns the list of users who can delegate bridge/meeting creation to the given user. Pass `~` as `extensionId` for the signed-in user. App permission: Video. Rate limit group: Medium.',
	},
	'videoMeetings.get': {
		riskLevel: 'read',
		description:
			'Get Video Meeting. Returns a user meeting by ID. App permission: Video. Rate limit group: Light.',
	},
	'videoMeetings.list': {
		riskLevel: 'read',
		description:
			'List Video Meetings. Returns the list of user meetings. App permission: Video. Rate limit group: Light.',
	},
	'videoRecordings.list': {
		riskLevel: 'destructive',
		description:
			'List User Recordings. Returns all recordings available for specific extension. This endpoint is used in admin recording service, not regular web. The result holds links to the recording files of your video meetings. Pass `~` as `accountId` for the account the token belongs to. Pass `~` as `extensionId` for the signed-in user. App permission: Video. Rate limit group: Light.',
	},
	'videoRecordings.listCompany': {
		riskLevel: 'destructive',
		description:
			'List Account Recordings. Returns all account recordings. This endpoint is used in Admin recording service, not regular web. The result holds links to the recording files of every video meeting in the account. Pass `~` as `accountId` for the account the token belongs to. App permission: Video. Rate limit group: Light.',
	},
	'webinarHistory.getInvitee': {
		riskLevel: 'read',
		description:
			'Get Session Invitee. Returns a historical session invitee information by ID (host interface). App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarHistory.getOwnParticipation': {
		riskLevel: 'read',
		description:
			'Get Participant Information. Returns the participant information specific to a webinar session. Accessible by any authenticated participant. For a non-authenticated participant, API returns error. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarHistory.getSession': {
		riskLevel: 'read',
		description:
			'Get Historical Webinar Session. Returns a historical webinar Session by ID. Access allowed to participants with original role as Host or CoHost. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarHistory.getWebinar': {
		riskLevel: 'read',
		description:
			'Get Historical Webinar. Returns a historical webinar information by ID (host interface). App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarHistory.listCompanySessions': {
		riskLevel: 'read',
		description:
			"List Historical Webinar Sessions across Multiple Webinars / Hosts. Returns the list of historical Webinar Sessions hosted by particular user(s) or all company users sorted by 'endTime' in the descending order. Depending on a session status 'endTime' can represent actual end time or scheduled end time. The user must have \"WebinarSettings\" permission granted otherwise the API returns HTTP 403. App permission: ReadWebinars. Rate limit group: Heavy.",
	},
	'webinarHistory.listInvitees': {
		riskLevel: 'read',
		description:
			"List Session Invitees. Returns the list of Invitees (co-hosts and panelists) of a given Webinar Session (host interface). An implicit record created for a Webinar 'Host' is always returned. App permission: ReadWebinars. Rate limit group: Heavy.",
	},
	'webinarHistory.listParticipants': {
		riskLevel: 'read',
		description:
			'List Session Participants. Returns the list of participants of a given Webinar Session (host interface). App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarHistory.listSessions': {
		riskLevel: 'read',
		description:
			"List Historical Webinar Sessions across Multiple Webinars. Returns the list of historical Webinar Sessions hosted by a current authorized user sorted by 'endTime' in the descending order. Depending on a session status 'endTime' can represent actual end time or scheduled end time. App permission: ReadWebinars. Rate limit group: Heavy.",
	},
	'webinarInvitees.delete': {
		riskLevel: 'destructive',
		description:
			"Delete Session Invitee. Deletes a Session Invitee. Implicit record created for a Webinar 'Host' cannot be deleted. Deleting an invitee for a Session in 'Active' or 'Finished' status is prohibited (HTTP 403). App permission: EditWebinars. Rate limit group: Heavy.",
	},
	'webinarInvitees.get': {
		riskLevel: 'read',
		description:
			'Get Session Invitee. Returns a Session Invitee information by ID. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarInvitees.list': {
		riskLevel: 'read',
		description:
			"List Session Invitees. Returns the list of Invitees (co-hosts and panelists in phase 1 and also invited attendees in subsequent phases) of a given Webinar Session. An implicit record created for a Webinar 'Host' is always returned. App permission: ReadWebinars. Rate limit group: Heavy.",
	},
	'webinarInvitees.update': {
		riskLevel: 'destructive',
		description:
			"Update Session Invitee. Updates a Session Invitee. 'role' is required (it can be changed from 'Panelist' to 'CoHost' or vise versa). It is disallowed to update 'linkedUser': it should be done by deleting then adding an invitee. For non-authenticated users 'firstName'/'lastName'/'email' can be specified, but not both. Implicit record created for a Webinar 'Host' cannot be modified. Also it is disallowed to change any other role to 'Host'. With `sendInvite` RingCentral emails the invitee. App permission: EditWebinars. Rate limit group: Heavy.",
	},
	'webinarInvitees.updateMany': {
		riskLevel: 'destructive',
		description:
			"Bulk Add/Delete Session Invitees. Adds, updates and deletes Webinar Session invitees in bulk (co-hosts and panelists in phase 1 and also invited attendees in subsequent phases). The payload may contain multiple added, updated or deleted invitees. For each added record 'role' and either 'firstName'/'lastName'/'email' (for non-authenticated users) or 'linkedUser.*' (for authenticated users) must be specified, but not both. For updated invitees 'id' and 'role' must be specified, 'linkedUser' change is not supported. For deleted invitees only there ids should be specified. The response contains added/updated records (full) and deleted records (ids only). With `sendInvite` RingCentral emails the invitees; added panelists get access. App permission: EditWebinars. Rate limit group: Heavy.",
	},
	'webinarRecordings.get': {
		riskLevel: 'read',
		description:
			"Get Webinar Recording. Returns the webinar recording by ID (Webinar host's interface). This API also returns sharing link if sharing is enabled. App permission: ReadWebinars. Rate limit group: Heavy.",
	},
	'webinarRecordings.getCompany': {
		riskLevel: 'read',
		description:
			'Get Webinar Recording (Admin). Returns the webinar recording by ID (Administrator\'s interface). The user must have "WebinarSettings" permission granted otherwise the API returns HTTP 403. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarRecordings.getDownloadLink': {
		riskLevel: 'destructive',
		description:
			'Get Webinar Recording Download Resource. Returns the webinar recording download link (both Webinar host\'s and admin interface). If called by a webinar host, the API returns error (403) if recording downloading is prohibited by company settings. The admin user who has "WebinarSettings" permission should be able to download recording regardless of current company settings. The result is a download link for the recording that works without signing in. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarRecordings.list': {
		riskLevel: 'read',
		description:
			'List Webinar Recordings. Returns the list of webinar recordings for a given webinar host user. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarRecordings.listCompany': {
		riskLevel: 'read',
		description:
			'List Webinar Recordings (Admin). Returns the list of webinar recordings (Administrator\'s interface). The user must have "WebinarSettings" permission granted otherwise the API returns HTTP 403. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarRegistrants.create': {
		riskLevel: 'destructive',
		description:
			'Create Registrant. Creates a new Registrant for a given session. Registration MUST be open for the session for this call to succeed (otherwise it should return HTTP 403). A caller must be an authorized user: either a host of the webinar or an IT Admin: a user from host\'s account with "WebinarSettings" permission. RingCentral registers the person and emails them the join details. App permission: EditWebinars. Rate limit group: Heavy.',
	},
	'webinarRegistrants.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Registrant. Deletes a Registrant by ID. Session must not be in finished state (otherwise it should return HTTP 403). A caller must be an authorized user: either a host of the webinar or an IT Admin: a user from host\'s account with "WebinarSettings" permission. App permission: EditWebinars. Rate limit group: Heavy.',
	},
	'webinarRegistrants.get': {
		riskLevel: 'read',
		description:
			'Get Registrant. Returns a Registrant by ID. A caller must be an authorized user: either a host of the webinar or an IT Admin: a user from host\'s account with "WebinarSettings" permission. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarRegistrants.list': {
		riskLevel: 'read',
		description:
			'List Session Registrants. Returns the list of Registrants ordered by "id" ascending. A caller must be an authorized user: either a host of the webinar or an IT Admin: a user from host\'s account with "WebinarSettings" permission. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarRegistration.getSession': {
		riskLevel: 'read',
		description:
			'Get Registration Session Info. Returns a registration Session information by ID. A caller must be an authorized user: either a host of the webinar or an IT Admin: a user from host\'s account with "WebinarSettings" permission. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarRegistration.updateSession': {
		riskLevel: 'destructive',
		description:
			'Update Registration Session. Updates a Session by ID. This is a PARTIAL update (PATCH), client may call it providing only attributes which are to be changed. A caller must be an authorized user: either a host of the webinar or an IT Admin: a user from host\'s account with "WebinarSettings" permission. If a session record with given ID doesn\'t exist on Registration Service side the API should return HTTP 404. It opens or closes public registration for the session and its emails. App permission: EditWebinars. Rate limit group: Heavy.',
	},
	'webinarSessions.create': {
		riskLevel: 'write',
		description:
			'Create Webinar Session. Creates a new Session for a given Webinar. App permission: EditWebinars. Rate limit group: Heavy.',
	},
	'webinarSessions.delete': {
		riskLevel: 'destructive',
		description:
			"Delete Webinar Session. Deletes a Webinar Session. All child objects (Invitees) will be also deleted. It is disallowed to delete a Session which is in 'Active' or 'Finished' state. App permission: EditWebinars. Rate limit group: Heavy.",
	},
	'webinarSessions.get': {
		riskLevel: 'read',
		description:
			'Get Webinar Session. Returns a Webinar Session by ID. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinarSessions.list': {
		riskLevel: 'read',
		description:
			"List Sessions across Multiple Webinars. Returns the list of Webinar Sessions hosted by a current authorized user sorted by 'scheduledStartTime' or 'creationTime' (if 'scheduledStartTime' is not set) in the ascending order. App permission: ReadWebinars. Rate limit group: Heavy.",
	},
	'webinarSessions.listCompany': {
		riskLevel: 'read',
		description:
			"List Sessions across Multiple Webinars/Hosts. Returns the list of Webinar Sessions hosted by all company users or particular user(s) sorted by 'scheduledStartTime' or 'creationTime' (if 'scheduledStartTime' is not set) in the ascending ordered. The user must have \"WebinarSettings\" permission granted otherwise the API returns HTTP 403. App permission: ReadWebinars. Rate limit group: Heavy.",
	},
	'webinarSessions.update': {
		riskLevel: 'write',
		description:
			"Update Webinar Session. Updates a Webinar Session. The payload may contain certain attributes from the Session resource (it is a partial update). Changing the 'status' field usually invokes certain workflow actions. Updating a Session in 'Active' or 'Finished' status is prohibited. Some status transitions (for example, to 'Active\" or 'Finished') may be prohibited. App permission: EditWebinars. Rate limit group: Heavy.",
	},
	'webinarSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create Webinar Subscription. Creates a new webinar subscription for the current authorized user / client application. RingCentral sends the webinar events to the address. Rate limit group: Medium.',
	},
	'webinarSubscriptions.delete': {
		riskLevel: 'destructive',
		description:
			'Cancel Webinar Subscription. Cancels the existing webinar subscription. Rate limit group: Medium.',
	},
	'webinarSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Get Webinar Subscription. Returns the webinar subscription by ID. Rate limit group: Light.',
	},
	'webinarSubscriptions.list': {
		riskLevel: 'read',
		description:
			'List Webinar Subscriptions. Returns a list of webinar subscriptions created by the user for the current authorized client application. Rate limit group: Light.',
	},
	'webinarSubscriptions.renew': {
		riskLevel: 'destructive',
		description:
			"Renew Webinar Subscription. Renews the existing webinar subscription. It keeps the webinar events going to the subscription's address. Rate limit group: Light.",
	},
	'webinarSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Update Webinar Subscription. Updates the existing subscription. The client application can extend/narrow the list of events for which it receives notifications within this subscription. If event filters are specified, calling this method modifies them for the existing subscription. The method also allows setting the subscription expiration time. If other than `events` and `expiresIn` parameters are passed in the request they will be ignored. If the request body is empty then the specified subscription will be just renewed without any event filter modifications and with default expiration time. RingCentral sends the webinar events to the address. Rate limit group: Medium.',
	},
	'webinars.create': {
		riskLevel: 'write',
		description:
			'Create Webinar. Creates a new webinar. If "host" parameter is NOT passed then the current authorized user will become a Host. If "host" parameter is passed then the caller must be a company administrator and have "WebinarSettings" permission. "host.linkedUser.accountId" must be the same as authorized user\'s account ID. The webinar settings which are not mandated at account level or are unlocked can be specified. All other settings are defaulted according to account policy. App permission: EditWebinars. Rate limit group: Heavy.',
	},
	'webinars.delete': {
		riskLevel: 'destructive',
		description:
			"Delete Webinar. Deletes a Webinar by ID. All child objects (Sessions, Invitees) will be also deleted. It is disallowed to delete a Webinar which has at least one Session in 'Active' or 'Finished' state. App permission: EditWebinars. Rate limit group: Heavy.",
	},
	'webinars.get': {
		riskLevel: 'read',
		description:
			'Get Webinar. Returns a Webinar information by ID. Some webinar settings are returned basing on webinar-level overrides, other - from default settings defined at account level. App permission: ReadWebinars. Rate limit group: Heavy.',
	},
	'webinars.list': {
		riskLevel: 'read',
		description:
			"List User's Webinars. Returns the list of Webinars hosted by a current authorized user sorted by 'scheduledStartTime' or 'creationTime' in the ascending order. App permission: ReadWebinars. Rate limit group: Heavy.",
	},
	'webinars.update': {
		riskLevel: 'write',
		description:
			'Update Webinar. Updates a Webinar. The payload may contain just changed fields of a Webinar resource (it is a partial update): host cannot be changed, and host user information cannot be updated; only the settings which are not mandated at account level or are unlocked can be changed; in order to reset a webinar password it should be passed as an empty string; "registrationStatus" cannot be changed. App permission: EditWebinars. Rate limit group: Heavy.',
	},
	'wirelessPoints.create': {
		riskLevel: 'destructive',
		description:
			'Create Wireless Point. Creates a new wireless point in network configuration with the emergency address assigned. Access point maps decide the emergency address 911 receives. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'wirelessPoints.createMany': {
		riskLevel: 'destructive',
		description:
			'Create Multiple Wireless Points. Creates multiple wireless points in a corporate map. The maximum number of wireless points per request is 10 000; limitation for account is 70 000. Access point maps decide the emergency address 911 receives. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'wirelessPoints.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Wireless Point. Deletes wireless point(s) of a corporate map by ID(s). Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'wirelessPoints.get': {
		riskLevel: 'read',
		description:
			'Get Wireless Point. Returns the specified wireless access point of a corporate map with the emergency address assigned. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'wirelessPoints.list': {
		riskLevel: 'read',
		description:
			'List Wireless Points. Returns account wireless points configured and used for Automatic Location Updates feature. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Medium.',
	},
	'wirelessPoints.update': {
		riskLevel: 'destructive',
		description:
			'Update Wireless Point. Updates the specified wireless access point of a corporate map by ID. Access point maps decide the emergency address 911 receives. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'wirelessPoints.updateMany': {
		riskLevel: 'destructive',
		description:
			'Update Multiple Wireless Points. Updates wireless points in corporate map. The maximum number of wireless points per request is 10 000; limitation for account is 70 000. Access point maps decide the emergency address 911 receives. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
	'wirelessPoints.validateMany': {
		riskLevel: 'read',
		description:
			'Validate Multiple Wireless Points. Validates wireless points before creation or update. The maximum number of wireless points per request is 10 000. Pass `~` as `accountId` for the account the token belongs to. App permission: EditAccounts. Rate limit group: Heavy.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof ringcentralEndpointsNested
>;
