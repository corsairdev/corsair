// Generated with endpoints/operation-types.ts from Podio's OpenAPI spec:
// one entry per operation in podio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { podioSchemaEntry } from './openapi-schema';
import { createPodioOperation as op } from './operations';

export const podioEndpointsNested = {
	actions: {
		get: op('actions.get'),
	},
	appMarket: {
		getShare: op('appMarket.getShare'),
		getShareByReference: op('appMarket.getShareByReference'),
		install: op('appMarket.install'),
		listCategories: op('appMarket.listCategories'),
		listOrgsWithPrivateShares: op('appMarket.listOrgsWithPrivateShares'),
		listOwnShares: op('appMarket.listOwnShares'),
		listRecommendedShares: op('appMarket.listRecommendedShares'),
		listSharesByAuthor: op('appMarket.listSharesByAuthor'),
		listSharesByCategory: op('appMarket.listSharesByCategory'),
		listTopShares: op('appMarket.listTopShares'),
		share: op('appMarket.share'),
		unshare: op('appMarket.unshare'),
		updateShare: op('appMarket.updateShare'),
	},
	apps: {
		activate: op('apps.activate'),
		addField: op('apps.addField'),
		create: op('apps.create'),
		deactivate: op('apps.deactivate'),
		delete: op('apps.delete'),
		deleteField: op('apps.deleteField'),
		get: op('apps.get'),
		getByLabels: op('apps.getByLabels'),
		getByUrlLabel: op('apps.getByUrlLabel'),
		getDependencies: op('apps.getDependencies'),
		getField: op('apps.getField'),
		getInverseDependencies: op('apps.getInverseDependencies'),
		getSpaceDependencies: op('apps.getSpaceDependencies'),
		install: op('apps.install'),
		list: op('apps.list'),
		listBySpace: op('apps.listBySpace'),
		listFeatures: op('apps.listFeatures'),
		listTop: op('apps.listTop'),
		listTopForOrg: op('apps.listTopForOrg'),
		searchIcons: op('apps.searchIcons'),
		update: op('apps.update'),
		updateDescription: op('apps.updateDescription'),
		updateField: op('apps.updateField'),
		updateOrder: op('apps.updateOrder'),
		updateUsage: op('apps.updateUsage'),
		updateV2: op('apps.updateV2'),
	},
	batches: {
		get: op('batches.get'),
		list: op('batches.list'),
		listRunning: op('batches.listRunning'),
	},
	calendar: {
		filterApp: op('calendar.filterApp'),
		getApp: op('calendar.getApp'),
		getAppIcal: op('calendar.getAppIcal'),
		getExport: op('calendar.getExport'),
		getExportByReference: op('calendar.getExportByReference'),
		getGlobal: op('calendar.getGlobal'),
		getGlobalIcal: op('calendar.getGlobalIcal'),
		getItemFieldIcal: op('calendar.getItemFieldIcal'),
		getLinkedAccount: op('calendar.getLinkedAccount'),
		getPersonalSummary: op('calendar.getPersonalSummary'),
		getSpace: op('calendar.getSpace'),
		getSpaceIcal: op('calendar.getSpaceIcal'),
		getSpaceSummary: op('calendar.getSpaceSummary'),
		getSummary: op('calendar.getSummary'),
		getTaskIcal: op('calendar.getTaskIcal'),
		listExports: op('calendar.listExports'),
		listExportsByReference: op('calendar.listExportsByReference'),
		moveExternalEvent: op('calendar.moveExternalEvent'),
		updateEvent: op('calendar.updateEvent'),
		updateExternalEventDuration: op('calendar.updateExternalEventDuration'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
		listRevisions: op('comments.listRevisions'),
		update: op('comments.update'),
	},
	contacts: {
		createSpaceContact: op('contacts.createSpaceContact'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		getLinkedAccountContact: op('contacts.getLinkedAccountContact'),
		getSpaceTotals: op('contacts.getSpaceTotals'),
		getTotals: op('contacts.getTotals'),
		getTotalsV3: op('contacts.getTotalsV3'),
		getUser: op('contacts.getUser'),
		getUserField: op('contacts.getUserField'),
		getVcard: op('contacts.getVcard'),
		list: op('contacts.list'),
		listByApp: op('contacts.listByApp'),
		listByOrg: op('contacts.listByOrg'),
		listBySpace: op('contacts.listBySpace'),
		listLinkedAccountContacts: op('contacts.listLinkedAccountContacts'),
		listSkills: op('contacts.listSkills'),
		update: op('contacts.update'),
		updateField: op('contacts.updateField'),
	},
	conversations: {
		addParticipants: op('conversations.addParticipants'),
		addParticipantsV2: op('conversations.addParticipantsV2'),
		countFlagged: op('conversations.countFlagged'),
		create: op('conversations.create'),
		createOnObject: op('conversations.createOnObject'),
		createV2: op('conversations.createV2'),
		get: op('conversations.get'),
		getDirect: op('conversations.getDirect'),
		getEvent: op('conversations.getEvent'),
		leave: op('conversations.leave'),
		list: op('conversations.list'),
		listEvents: op('conversations.listEvents'),
		listFlagged: op('conversations.listFlagged'),
		listOnObject: op('conversations.listOnObject'),
		markAllRead: op('conversations.markAllRead'),
		markRead: op('conversations.markRead'),
		markUnread: op('conversations.markUnread'),
		reply: op('conversations.reply'),
		replyV2: op('conversations.replyV2'),
		search: op('conversations.search'),
		star: op('conversations.star'),
		unstar: op('conversations.unstar'),
	},
	devices: {
		installApp: op('devices.installApp'),
	},
	email: {
		exportContactForReference: op('email.exportContactForReference'),
		exportGlobalContact: op('email.exportGlobalContact'),
		getAppConfig: op('email.getAppConfig'),
		getContactForReference: op('email.getContactForReference'),
		getContactForReferenceVcard: op('email.getContactForReferenceVcard'),
		getGlobalContact: op('email.getGlobalContact'),
		getGlobalContactVcard: op('email.getGlobalContactVcard'),
		getGroups: op('email.getGroups'),
		updateAppConfig: op('email.updateAppConfig'),
		updateGroups: op('email.updateGroups'),
	},
	embeds: {
		create: op('embeds.create'),
	},
	files: {
		attach: op('files.attach'),
		copy: op('files.copy'),
		delete: op('files.delete'),
		download: op('files.download'),
		get: op('files.get'),
		list: op('files.list'),
		listByApp: op('files.listByApp'),
		listBySpace: op('files.listBySpace'),
		listLatestBySpace: op('files.listLatestBySpace'),
		listLinkedAccount: op('files.listLinkedAccount'),
		replace: op('files.replace'),
		update: op('files.update'),
		upload: op('files.upload'),
		uploadLinkedAccount: op('files.uploadLinkedAccount'),
	},
	flows: {
		create: op('flows.create'),
		delete: op('flows.delete'),
		get: op('flows.get'),
		getContext: op('flows.getContext'),
		list: op('flows.list'),
		listAttributes: op('flows.listAttributes'),
		listEffectAttributes: op('flows.listEffectAttributes'),
		update: op('flows.update'),
	},
	forms: {
		activate: op('forms.activate'),
		create: op('forms.create'),
		deactivate: op('forms.deactivate'),
		delete: op('forms.delete'),
		get: op('forms.get'),
		list: op('forms.list'),
		update: op('forms.update'),
	},
	friends: {
		remove: op('friends.remove'),
	},
	grants: {
		count: op('grants.count'),
		create: op('grants.create'),
		getOwn: op('grants.getOwn'),
		list: op('grants.list'),
		listOwnOnOrg: op('grants.listOwnOnOrg'),
		listToUserOnSpace: op('grants.listToUserOnSpace'),
		remove: op('grants.remove'),
		removeAll: op('grants.removeAll'),
		update: op('grants.update'),
	},
	hooks: {
		create: op('hooks.create'),
		delete: op('hooks.delete'),
		list: op('hooks.list'),
		requestVerification: op('hooks.requestVerification'),
		validateVerification: op('hooks.validateVerification'),
	},
	importer: {
		getInfo: op('importer.getInfo'),
		importItems: op('importer.importItems'),
		importSpaceContacts: op('importer.importSpaceContacts'),
		preview: op('importer.preview'),
	},
	integrations: {
		create: op('integrations.create'),
		delete: op('integrations.delete'),
		get: op('integrations.get'),
		listFields: op('integrations.listFields'),
		update: op('integrations.update'),
		updateMapping: op('integrations.updateMapping'),
	},
	items: {
		calculate: op('items.calculate'),
		clone: op('items.clone'),
		count: op('items.count'),
		create: op('items.create'),
		delete: op('items.delete'),
		deleteMany: op('items.deleteMany'),
		deleteReference: op('items.deleteReference'),
		export: op('items.export'),
		exportXlsx: op('items.exportXlsx'),
		filter: op('items.filter'),
		filterByView: op('items.filterByView'),
		findReferenceable: op('items.findReferenceable'),
		get: op('items.get'),
		getAppValues: op('items.getAppValues'),
		getByAppItemId: op('items.getByAppItemId'),
		getByExternalId: op('items.getByExternalId'),
		getClone: op('items.getClone'),
		getFieldRange: op('items.getFieldRange'),
		getFieldValues: op('items.getFieldValues'),
		getFieldValuesV2: op('items.getFieldValuesV2'),
		getMeetingUrl: op('items.getMeetingUrl'),
		getRecalcStatus: op('items.getRecalcStatus'),
		getReferencePreview: op('items.getReferencePreview'),
		getRevision: op('items.getRevision'),
		getRevisionDiff: op('items.getRevisionDiff'),
		getTopFieldValues: op('items.getTopFieldValues'),
		getValues: op('items.getValues'),
		getValuesV2: op('items.getValuesV2'),
		listReferences: op('items.listReferences'),
		listReferencesByField: op('items.listReferencesByField'),
		listRevisions: op('items.listRevisions'),
		rearrange: op('items.rearrange'),
		revertRevision: op('items.revertRevision'),
		revertToRevision: op('items.revertToRevision'),
		setParticipation: op('items.setParticipation'),
		update: op('items.update'),
		updateFieldValues: op('items.updateFieldValues'),
		updateValues: op('items.updateValues'),
	},
	layouts: {
		delete: op('layouts.delete'),
		get: op('layouts.get'),
		getDefault: op('layouts.getDefault'),
		getItemBadge: op('layouts.getItemBadge'),
		update: op('layouts.update'),
	},
	linkedAccounts: {
		list: op('linkedAccounts.list'),
	},
	notifications: {
		countNew: op('notifications.countNew'),
		get: op('notifications.get'),
		getSettings: op('notifications.getSettings'),
		list: op('notifications.list'),
		markAllViewed: op('notifications.markAllViewed'),
		markUnviewed: op('notifications.markUnviewed'),
		markUnviewedByReference: op('notifications.markUnviewedByReference'),
		markViewed: op('notifications.markViewed'),
		markViewedByReference: op('notifications.markViewedByReference'),
		star: op('notifications.star'),
		unstar: op('notifications.unstar'),
		updateSettings: op('notifications.updateSettings'),
	},
	oauth: {
		getScope: op('oauth.getScope'),
	},
	orgs: {
		create: op('orgs.create'),
		createAppStoreProfile: op('orgs.createAppStoreProfile'),
		deleteAppStoreProfile: op('orgs.deleteAppStoreProfile'),
		deleteMemberRole: op('orgs.deleteMemberRole'),
		endMembership: op('orgs.endMembership'),
		get: op('orgs.get'),
		getAppStoreProfile: op('orgs.getAppStoreProfile'),
		getByUrl: op('orgs.getByUrl'),
		getLoginReport: op('orgs.getLoginReport'),
		getMember: op('orgs.getMember'),
		getSpaceByUrl: op('orgs.getSpaceByUrl'),
		list: op('orgs.list'),
		listAdminOrgsByEmail: op('orgs.listAdminOrgsByEmail'),
		listAdmins: op('orgs.listAdmins'),
		listAllSpaces: op('orgs.listAllSpaces'),
		listMemberSpaceMemberships: op('orgs.listMemberSpaceMemberships'),
		listMembers: op('orgs.listMembers'),
		listShared: op('orgs.listShared'),
		listSpaces: op('orgs.listSpaces'),
		searchMembers: op('orgs.searchMembers'),
		update: op('orgs.update'),
		updateAppStoreProfile: op('orgs.updateAppStoreProfile'),
	},
	questions: {
		answer: op('questions.answer'),
		create: op('questions.create'),
		listAnswers: op('questions.listAnswers'),
	},
	ratings: {
		add: op('ratings.add'),
		get: op('ratings.get'),
		getLikeCount: op('ratings.getLikeCount'),
		getOwn: op('ratings.getOwn'),
		list: op('ratings.list'),
		listAll: op('ratings.listAll'),
		listLikedBy: op('ratings.listLikedBy'),
		remove: op('ratings.remove'),
	},
	recurrences: {
		delete: op('recurrences.delete'),
		get: op('recurrences.get'),
		set: op('recurrences.set'),
	},
	references: {
		countAccessibleBy: op('references.countAccessibleBy'),
		get: op('references.get'),
		listAccessibleBy: op('references.listAccessibleBy'),
		resolveUrl: op('references.resolveUrl'),
		search: op('references.search'),
	},
	reminders: {
		delete: op('reminders.delete'),
		get: op('reminders.get'),
		set: op('reminders.set'),
		snooze: op('reminders.snooze'),
	},
	search: {
		byAppInSpace: op('search.byAppInSpace'),
		global: op('search.global'),
		globalV2: op('search.globalV2'),
		inApp: op('search.inApp'),
		inAppV2: op('search.inAppV2'),
		inOrg: op('search.inOrg'),
		inOrgV2: op('search.inOrgV2'),
		inSpace: op('search.inSpace'),
		inSpaceV2: op('search.inSpaceV2'),
	},
	spaceMembers: {
		acceptRequest: op('spaceMembers.acceptRequest'),
		add: op('spaceMembers.add'),
		countByType: op('spaceMembers.countByType'),
		end: op('spaceMembers.end'),
		get: op('spaceMembers.get'),
		getV2: op('spaceMembers.getV2'),
		join: op('spaceMembers.join'),
		list: op('spaceMembers.list'),
		listByRole: op('spaceMembers.listByRole'),
		listV2: op('spaceMembers.listV2'),
		request: op('spaceMembers.request'),
		update: op('spaceMembers.update'),
	},
	spaces: {
		archive: op('spaces.archive'),
		create: op('spaces.create'),
		delete: op('spaces.delete'),
		get: op('spaces.get'),
		getAvailableSeats: op('spaces.getAvailableSeats'),
		getByOrgAndUrlLabel: op('spaces.getByOrgAndUrlLabel'),
		getByUrl: op('spaces.getByUrl'),
		listAvailable: op('spaces.listAvailable'),
		listByOrg: op('spaces.listByOrg'),
		listTop: op('spaces.listTop'),
		restore: op('spaces.restore'),
		update: op('spaces.update'),
	},
	statuses: {
		create: op('statuses.create'),
		delete: op('statuses.delete'),
		get: op('statuses.get'),
		update: op('statuses.update'),
	},
	stream: {
		filterApp: op('stream.filterApp'),
		getApp: op('stream.getApp'),
		getAppV3: op('stream.getAppV3'),
		getGlobal: op('stream.getGlobal'),
		getGlobalV3: op('stream.getGlobalV3'),
		getObject: op('stream.getObject'),
		getObjectEventGroup: op('stream.getObjectEventGroup'),
		getObjectEventGroupByReference: op('stream.getObjectEventGroupByReference'),
		getObjectV3: op('stream.getObjectV3'),
		getOrg: op('stream.getOrg'),
		getOrgV3: op('stream.getOrgV3'),
		getSpace: op('stream.getSpace'),
		getSpaceV3: op('stream.getSpaceV3'),
		getUser: op('stream.getUser'),
		getUserV3: op('stream.getUserV3'),
		listObjectEventGroups: op('stream.listObjectEventGroups'),
	},
	subscriptions: {
		get: op('subscriptions.get'),
		getByReference: op('subscriptions.getByReference'),
		listInactive: op('subscriptions.listInactive'),
		subscribe: op('subscriptions.subscribe'),
		unsubscribe: op('subscriptions.unsubscribe'),
		unsubscribeByReference: op('subscriptions.unsubscribeByReference'),
	},
	tags: {
		create: op('tags.create'),
		listByApp: op('tags.listByApp'),
		listByOrg: op('tags.listByOrg'),
		listBySpace: op('tags.listBySpace'),
		listTopByApp: op('tags.listTopByApp'),
		remove: op('tags.remove'),
		searchApp: op('tags.searchApp'),
		searchOrg: op('tags.searchOrg'),
		searchSpace: op('tags.searchSpace'),
		update: op('tags.update'),
	},
	tasks: {
		assign: op('tasks.assign'),
		complete: op('tasks.complete'),
		countByReference: op('tasks.countByReference'),
		create: op('tasks.create'),
		createLabel: op('tasks.createLabel'),
		createWithReference: op('tasks.createWithReference'),
		delete: op('tasks.delete'),
		deleteLabel: op('tasks.deleteLabel'),
		get: op('tasks.get'),
		getOrgSummary: op('tasks.getOrgSummary'),
		getPersonalSummary: op('tasks.getPersonalSummary'),
		getReferenceSummary: op('tasks.getReferenceSummary'),
		getSpaceSummary: op('tasks.getSpaceSummary'),
		getSummary: op('tasks.getSummary'),
		getTotals: op('tasks.getTotals'),
		getTotalsByTime: op('tasks.getTotalsByTime'),
		incomplete: op('tasks.incomplete'),
		list: op('tasks.list'),
		listByReference: op('tasks.listByReference'),
		listLabels: op('tasks.listLabels'),
		rank: op('tasks.rank'),
		removeReference: op('tasks.removeReference'),
		update: op('tasks.update'),
		updateDescription: op('tasks.updateDescription'),
		updateDue: op('tasks.updateDue'),
		updateLabel: op('tasks.updateLabel'),
		updateLabels: op('tasks.updateLabels'),
		updatePrivate: op('tasks.updatePrivate'),
		updateReference: op('tasks.updateReference'),
		updateText: op('tasks.updateText'),
	},
	users: {
		deleteProperty: op('users.deleteProperty'),
		get: op('users.get'),
		getNotificationSetting: op('users.getNotificationSetting'),
		getNotificationSettings: op('users.getNotificationSettings'),
		getProfile: op('users.getProfile'),
		getProfileField: op('users.getProfileField'),
		getProperty: op('users.getProperty'),
		getStatus: op('users.getStatus'),
		setProperties: op('users.setProperties'),
		setProperty: op('users.setProperty'),
		updateNotificationSetting: op('users.updateNotificationSetting'),
		updateNotificationSettings: op('users.updateNotificationSettings'),
		updateProfile: op('users.updateProfile'),
		updateProfileField: op('users.updateProfileField'),
	},
	views: {
		create: op('views.create'),
		delete: op('views.delete'),
		get: op('views.get'),
		list: op('views.list'),
		makeDefault: op('views.makeDefault'),
		update: op('views.update'),
		updateLast: op('views.updateLast'),
	},
	votings: {
		create: op('votings.create'),
		createAnswer: op('votings.createAnswer'),
		delete: op('votings.delete'),
		deleteAnswer: op('votings.deleteAnswer'),
		get: op('votings.get'),
		getItemResult: op('votings.getItemResult'),
		list: op('votings.list'),
		listItemResults: op('votings.listItemResults'),
		listVoters: op('votings.listVoters'),
		reorder: op('votings.reorder'),
		reorderAnswers: op('votings.reorderAnswers'),
		unvote: op('votings.unvote'),
		update: op('votings.update'),
		updateAnswer: op('votings.updateAnswer'),
		updateMany: op('votings.updateMany'),
		vote: op('votings.vote'),
	},
	widgets: {
		clone: op('widgets.clone'),
		create: op('widgets.create'),
		delete: op('widgets.delete'),
		get: op('widgets.get'),
		list: op('widgets.list'),
		update: op('widgets.update'),
		updateOrder: op('widgets.updateOrder'),
	},
} as const;

export const podioEndpointSchemas = {
	'actions.get': podioSchemaEntry('actions.get'),
	'appMarket.getShare': podioSchemaEntry('appMarket.getShare'),
	'appMarket.getShareByReference': podioSchemaEntry(
		'appMarket.getShareByReference',
	),
	'appMarket.install': podioSchemaEntry('appMarket.install'),
	'appMarket.listCategories': podioSchemaEntry('appMarket.listCategories'),
	'appMarket.listOrgsWithPrivateShares': podioSchemaEntry(
		'appMarket.listOrgsWithPrivateShares',
	),
	'appMarket.listOwnShares': podioSchemaEntry('appMarket.listOwnShares'),
	'appMarket.listRecommendedShares': podioSchemaEntry(
		'appMarket.listRecommendedShares',
	),
	'appMarket.listSharesByAuthor': podioSchemaEntry(
		'appMarket.listSharesByAuthor',
	),
	'appMarket.listSharesByCategory': podioSchemaEntry(
		'appMarket.listSharesByCategory',
	),
	'appMarket.listTopShares': podioSchemaEntry('appMarket.listTopShares'),
	'appMarket.share': podioSchemaEntry('appMarket.share'),
	'appMarket.unshare': podioSchemaEntry('appMarket.unshare'),
	'appMarket.updateShare': podioSchemaEntry('appMarket.updateShare'),
	'apps.activate': podioSchemaEntry('apps.activate'),
	'apps.addField': podioSchemaEntry('apps.addField'),
	'apps.create': podioSchemaEntry('apps.create'),
	'apps.deactivate': podioSchemaEntry('apps.deactivate'),
	'apps.delete': podioSchemaEntry('apps.delete'),
	'apps.deleteField': podioSchemaEntry('apps.deleteField'),
	'apps.get': podioSchemaEntry('apps.get'),
	'apps.getByLabels': podioSchemaEntry('apps.getByLabels'),
	'apps.getByUrlLabel': podioSchemaEntry('apps.getByUrlLabel'),
	'apps.getDependencies': podioSchemaEntry('apps.getDependencies'),
	'apps.getField': podioSchemaEntry('apps.getField'),
	'apps.getInverseDependencies': podioSchemaEntry(
		'apps.getInverseDependencies',
	),
	'apps.getSpaceDependencies': podioSchemaEntry('apps.getSpaceDependencies'),
	'apps.install': podioSchemaEntry('apps.install'),
	'apps.list': podioSchemaEntry('apps.list'),
	'apps.listBySpace': podioSchemaEntry('apps.listBySpace'),
	'apps.listFeatures': podioSchemaEntry('apps.listFeatures'),
	'apps.listTop': podioSchemaEntry('apps.listTop'),
	'apps.listTopForOrg': podioSchemaEntry('apps.listTopForOrg'),
	'apps.searchIcons': podioSchemaEntry('apps.searchIcons'),
	'apps.update': podioSchemaEntry('apps.update'),
	'apps.updateDescription': podioSchemaEntry('apps.updateDescription'),
	'apps.updateField': podioSchemaEntry('apps.updateField'),
	'apps.updateOrder': podioSchemaEntry('apps.updateOrder'),
	'apps.updateUsage': podioSchemaEntry('apps.updateUsage'),
	'apps.updateV2': podioSchemaEntry('apps.updateV2'),
	'batches.get': podioSchemaEntry('batches.get'),
	'batches.list': podioSchemaEntry('batches.list'),
	'batches.listRunning': podioSchemaEntry('batches.listRunning'),
	'calendar.filterApp': podioSchemaEntry('calendar.filterApp'),
	'calendar.getApp': podioSchemaEntry('calendar.getApp'),
	'calendar.getAppIcal': podioSchemaEntry('calendar.getAppIcal'),
	'calendar.getExport': podioSchemaEntry('calendar.getExport'),
	'calendar.getExportByReference': podioSchemaEntry(
		'calendar.getExportByReference',
	),
	'calendar.getGlobal': podioSchemaEntry('calendar.getGlobal'),
	'calendar.getGlobalIcal': podioSchemaEntry('calendar.getGlobalIcal'),
	'calendar.getItemFieldIcal': podioSchemaEntry('calendar.getItemFieldIcal'),
	'calendar.getLinkedAccount': podioSchemaEntry('calendar.getLinkedAccount'),
	'calendar.getPersonalSummary': podioSchemaEntry(
		'calendar.getPersonalSummary',
	),
	'calendar.getSpace': podioSchemaEntry('calendar.getSpace'),
	'calendar.getSpaceIcal': podioSchemaEntry('calendar.getSpaceIcal'),
	'calendar.getSpaceSummary': podioSchemaEntry('calendar.getSpaceSummary'),
	'calendar.getSummary': podioSchemaEntry('calendar.getSummary'),
	'calendar.getTaskIcal': podioSchemaEntry('calendar.getTaskIcal'),
	'calendar.listExports': podioSchemaEntry('calendar.listExports'),
	'calendar.listExportsByReference': podioSchemaEntry(
		'calendar.listExportsByReference',
	),
	'calendar.moveExternalEvent': podioSchemaEntry('calendar.moveExternalEvent'),
	'calendar.updateEvent': podioSchemaEntry('calendar.updateEvent'),
	'calendar.updateExternalEventDuration': podioSchemaEntry(
		'calendar.updateExternalEventDuration',
	),
	'comments.create': podioSchemaEntry('comments.create'),
	'comments.delete': podioSchemaEntry('comments.delete'),
	'comments.get': podioSchemaEntry('comments.get'),
	'comments.list': podioSchemaEntry('comments.list'),
	'comments.listRevisions': podioSchemaEntry('comments.listRevisions'),
	'comments.update': podioSchemaEntry('comments.update'),
	'contacts.createSpaceContact': podioSchemaEntry(
		'contacts.createSpaceContact',
	),
	'contacts.delete': podioSchemaEntry('contacts.delete'),
	'contacts.get': podioSchemaEntry('contacts.get'),
	'contacts.getLinkedAccountContact': podioSchemaEntry(
		'contacts.getLinkedAccountContact',
	),
	'contacts.getSpaceTotals': podioSchemaEntry('contacts.getSpaceTotals'),
	'contacts.getTotals': podioSchemaEntry('contacts.getTotals'),
	'contacts.getTotalsV3': podioSchemaEntry('contacts.getTotalsV3'),
	'contacts.getUser': podioSchemaEntry('contacts.getUser'),
	'contacts.getUserField': podioSchemaEntry('contacts.getUserField'),
	'contacts.getVcard': podioSchemaEntry('contacts.getVcard'),
	'contacts.list': podioSchemaEntry('contacts.list'),
	'contacts.listByApp': podioSchemaEntry('contacts.listByApp'),
	'contacts.listByOrg': podioSchemaEntry('contacts.listByOrg'),
	'contacts.listBySpace': podioSchemaEntry('contacts.listBySpace'),
	'contacts.listLinkedAccountContacts': podioSchemaEntry(
		'contacts.listLinkedAccountContacts',
	),
	'contacts.listSkills': podioSchemaEntry('contacts.listSkills'),
	'contacts.update': podioSchemaEntry('contacts.update'),
	'contacts.updateField': podioSchemaEntry('contacts.updateField'),
	'conversations.addParticipants': podioSchemaEntry(
		'conversations.addParticipants',
	),
	'conversations.addParticipantsV2': podioSchemaEntry(
		'conversations.addParticipantsV2',
	),
	'conversations.countFlagged': podioSchemaEntry('conversations.countFlagged'),
	'conversations.create': podioSchemaEntry('conversations.create'),
	'conversations.createOnObject': podioSchemaEntry(
		'conversations.createOnObject',
	),
	'conversations.createV2': podioSchemaEntry('conversations.createV2'),
	'conversations.get': podioSchemaEntry('conversations.get'),
	'conversations.getDirect': podioSchemaEntry('conversations.getDirect'),
	'conversations.getEvent': podioSchemaEntry('conversations.getEvent'),
	'conversations.leave': podioSchemaEntry('conversations.leave'),
	'conversations.list': podioSchemaEntry('conversations.list'),
	'conversations.listEvents': podioSchemaEntry('conversations.listEvents'),
	'conversations.listFlagged': podioSchemaEntry('conversations.listFlagged'),
	'conversations.listOnObject': podioSchemaEntry('conversations.listOnObject'),
	'conversations.markAllRead': podioSchemaEntry('conversations.markAllRead'),
	'conversations.markRead': podioSchemaEntry('conversations.markRead'),
	'conversations.markUnread': podioSchemaEntry('conversations.markUnread'),
	'conversations.reply': podioSchemaEntry('conversations.reply'),
	'conversations.replyV2': podioSchemaEntry('conversations.replyV2'),
	'conversations.search': podioSchemaEntry('conversations.search'),
	'conversations.star': podioSchemaEntry('conversations.star'),
	'conversations.unstar': podioSchemaEntry('conversations.unstar'),
	'devices.installApp': podioSchemaEntry('devices.installApp'),
	'email.exportContactForReference': podioSchemaEntry(
		'email.exportContactForReference',
	),
	'email.exportGlobalContact': podioSchemaEntry('email.exportGlobalContact'),
	'email.getAppConfig': podioSchemaEntry('email.getAppConfig'),
	'email.getContactForReference': podioSchemaEntry(
		'email.getContactForReference',
	),
	'email.getContactForReferenceVcard': podioSchemaEntry(
		'email.getContactForReferenceVcard',
	),
	'email.getGlobalContact': podioSchemaEntry('email.getGlobalContact'),
	'email.getGlobalContactVcard': podioSchemaEntry(
		'email.getGlobalContactVcard',
	),
	'email.getGroups': podioSchemaEntry('email.getGroups'),
	'email.updateAppConfig': podioSchemaEntry('email.updateAppConfig'),
	'email.updateGroups': podioSchemaEntry('email.updateGroups'),
	'embeds.create': podioSchemaEntry('embeds.create'),
	'files.attach': podioSchemaEntry('files.attach'),
	'files.copy': podioSchemaEntry('files.copy'),
	'files.delete': podioSchemaEntry('files.delete'),
	'files.download': podioSchemaEntry('files.download'),
	'files.get': podioSchemaEntry('files.get'),
	'files.list': podioSchemaEntry('files.list'),
	'files.listByApp': podioSchemaEntry('files.listByApp'),
	'files.listBySpace': podioSchemaEntry('files.listBySpace'),
	'files.listLatestBySpace': podioSchemaEntry('files.listLatestBySpace'),
	'files.listLinkedAccount': podioSchemaEntry('files.listLinkedAccount'),
	'files.replace': podioSchemaEntry('files.replace'),
	'files.update': podioSchemaEntry('files.update'),
	'files.upload': podioSchemaEntry('files.upload'),
	'files.uploadLinkedAccount': podioSchemaEntry('files.uploadLinkedAccount'),
	'flows.create': podioSchemaEntry('flows.create'),
	'flows.delete': podioSchemaEntry('flows.delete'),
	'flows.get': podioSchemaEntry('flows.get'),
	'flows.getContext': podioSchemaEntry('flows.getContext'),
	'flows.list': podioSchemaEntry('flows.list'),
	'flows.listAttributes': podioSchemaEntry('flows.listAttributes'),
	'flows.listEffectAttributes': podioSchemaEntry('flows.listEffectAttributes'),
	'flows.update': podioSchemaEntry('flows.update'),
	'forms.activate': podioSchemaEntry('forms.activate'),
	'forms.create': podioSchemaEntry('forms.create'),
	'forms.deactivate': podioSchemaEntry('forms.deactivate'),
	'forms.delete': podioSchemaEntry('forms.delete'),
	'forms.get': podioSchemaEntry('forms.get'),
	'forms.list': podioSchemaEntry('forms.list'),
	'forms.update': podioSchemaEntry('forms.update'),
	'friends.remove': podioSchemaEntry('friends.remove'),
	'grants.count': podioSchemaEntry('grants.count'),
	'grants.create': podioSchemaEntry('grants.create'),
	'grants.getOwn': podioSchemaEntry('grants.getOwn'),
	'grants.list': podioSchemaEntry('grants.list'),
	'grants.listOwnOnOrg': podioSchemaEntry('grants.listOwnOnOrg'),
	'grants.listToUserOnSpace': podioSchemaEntry('grants.listToUserOnSpace'),
	'grants.remove': podioSchemaEntry('grants.remove'),
	'grants.removeAll': podioSchemaEntry('grants.removeAll'),
	'grants.update': podioSchemaEntry('grants.update'),
	'hooks.create': podioSchemaEntry('hooks.create'),
	'hooks.delete': podioSchemaEntry('hooks.delete'),
	'hooks.list': podioSchemaEntry('hooks.list'),
	'hooks.requestVerification': podioSchemaEntry('hooks.requestVerification'),
	'hooks.validateVerification': podioSchemaEntry('hooks.validateVerification'),
	'importer.getInfo': podioSchemaEntry('importer.getInfo'),
	'importer.importItems': podioSchemaEntry('importer.importItems'),
	'importer.importSpaceContacts': podioSchemaEntry(
		'importer.importSpaceContacts',
	),
	'importer.preview': podioSchemaEntry('importer.preview'),
	'integrations.create': podioSchemaEntry('integrations.create'),
	'integrations.delete': podioSchemaEntry('integrations.delete'),
	'integrations.get': podioSchemaEntry('integrations.get'),
	'integrations.listFields': podioSchemaEntry('integrations.listFields'),
	'integrations.update': podioSchemaEntry('integrations.update'),
	'integrations.updateMapping': podioSchemaEntry('integrations.updateMapping'),
	'items.calculate': podioSchemaEntry('items.calculate'),
	'items.clone': podioSchemaEntry('items.clone'),
	'items.count': podioSchemaEntry('items.count'),
	'items.create': podioSchemaEntry('items.create'),
	'items.delete': podioSchemaEntry('items.delete'),
	'items.deleteMany': podioSchemaEntry('items.deleteMany'),
	'items.deleteReference': podioSchemaEntry('items.deleteReference'),
	'items.export': podioSchemaEntry('items.export'),
	'items.exportXlsx': podioSchemaEntry('items.exportXlsx'),
	'items.filter': podioSchemaEntry('items.filter'),
	'items.filterByView': podioSchemaEntry('items.filterByView'),
	'items.findReferenceable': podioSchemaEntry('items.findReferenceable'),
	'items.get': podioSchemaEntry('items.get'),
	'items.getAppValues': podioSchemaEntry('items.getAppValues'),
	'items.getByAppItemId': podioSchemaEntry('items.getByAppItemId'),
	'items.getByExternalId': podioSchemaEntry('items.getByExternalId'),
	'items.getClone': podioSchemaEntry('items.getClone'),
	'items.getFieldRange': podioSchemaEntry('items.getFieldRange'),
	'items.getFieldValues': podioSchemaEntry('items.getFieldValues'),
	'items.getFieldValuesV2': podioSchemaEntry('items.getFieldValuesV2'),
	'items.getMeetingUrl': podioSchemaEntry('items.getMeetingUrl'),
	'items.getRecalcStatus': podioSchemaEntry('items.getRecalcStatus'),
	'items.getReferencePreview': podioSchemaEntry('items.getReferencePreview'),
	'items.getRevision': podioSchemaEntry('items.getRevision'),
	'items.getRevisionDiff': podioSchemaEntry('items.getRevisionDiff'),
	'items.getTopFieldValues': podioSchemaEntry('items.getTopFieldValues'),
	'items.getValues': podioSchemaEntry('items.getValues'),
	'items.getValuesV2': podioSchemaEntry('items.getValuesV2'),
	'items.listReferences': podioSchemaEntry('items.listReferences'),
	'items.listReferencesByField': podioSchemaEntry(
		'items.listReferencesByField',
	),
	'items.listRevisions': podioSchemaEntry('items.listRevisions'),
	'items.rearrange': podioSchemaEntry('items.rearrange'),
	'items.revertRevision': podioSchemaEntry('items.revertRevision'),
	'items.revertToRevision': podioSchemaEntry('items.revertToRevision'),
	'items.setParticipation': podioSchemaEntry('items.setParticipation'),
	'items.update': podioSchemaEntry('items.update'),
	'items.updateFieldValues': podioSchemaEntry('items.updateFieldValues'),
	'items.updateValues': podioSchemaEntry('items.updateValues'),
	'layouts.delete': podioSchemaEntry('layouts.delete'),
	'layouts.get': podioSchemaEntry('layouts.get'),
	'layouts.getDefault': podioSchemaEntry('layouts.getDefault'),
	'layouts.getItemBadge': podioSchemaEntry('layouts.getItemBadge'),
	'layouts.update': podioSchemaEntry('layouts.update'),
	'linkedAccounts.list': podioSchemaEntry('linkedAccounts.list'),
	'notifications.countNew': podioSchemaEntry('notifications.countNew'),
	'notifications.get': podioSchemaEntry('notifications.get'),
	'notifications.getSettings': podioSchemaEntry('notifications.getSettings'),
	'notifications.list': podioSchemaEntry('notifications.list'),
	'notifications.markAllViewed': podioSchemaEntry(
		'notifications.markAllViewed',
	),
	'notifications.markUnviewed': podioSchemaEntry('notifications.markUnviewed'),
	'notifications.markUnviewedByReference': podioSchemaEntry(
		'notifications.markUnviewedByReference',
	),
	'notifications.markViewed': podioSchemaEntry('notifications.markViewed'),
	'notifications.markViewedByReference': podioSchemaEntry(
		'notifications.markViewedByReference',
	),
	'notifications.star': podioSchemaEntry('notifications.star'),
	'notifications.unstar': podioSchemaEntry('notifications.unstar'),
	'notifications.updateSettings': podioSchemaEntry(
		'notifications.updateSettings',
	),
	'oauth.getScope': podioSchemaEntry('oauth.getScope'),
	'orgs.create': podioSchemaEntry('orgs.create'),
	'orgs.createAppStoreProfile': podioSchemaEntry('orgs.createAppStoreProfile'),
	'orgs.deleteAppStoreProfile': podioSchemaEntry('orgs.deleteAppStoreProfile'),
	'orgs.deleteMemberRole': podioSchemaEntry('orgs.deleteMemberRole'),
	'orgs.endMembership': podioSchemaEntry('orgs.endMembership'),
	'orgs.get': podioSchemaEntry('orgs.get'),
	'orgs.getAppStoreProfile': podioSchemaEntry('orgs.getAppStoreProfile'),
	'orgs.getByUrl': podioSchemaEntry('orgs.getByUrl'),
	'orgs.getLoginReport': podioSchemaEntry('orgs.getLoginReport'),
	'orgs.getMember': podioSchemaEntry('orgs.getMember'),
	'orgs.getSpaceByUrl': podioSchemaEntry('orgs.getSpaceByUrl'),
	'orgs.list': podioSchemaEntry('orgs.list'),
	'orgs.listAdminOrgsByEmail': podioSchemaEntry('orgs.listAdminOrgsByEmail'),
	'orgs.listAdmins': podioSchemaEntry('orgs.listAdmins'),
	'orgs.listAllSpaces': podioSchemaEntry('orgs.listAllSpaces'),
	'orgs.listMemberSpaceMemberships': podioSchemaEntry(
		'orgs.listMemberSpaceMemberships',
	),
	'orgs.listMembers': podioSchemaEntry('orgs.listMembers'),
	'orgs.listShared': podioSchemaEntry('orgs.listShared'),
	'orgs.listSpaces': podioSchemaEntry('orgs.listSpaces'),
	'orgs.searchMembers': podioSchemaEntry('orgs.searchMembers'),
	'orgs.update': podioSchemaEntry('orgs.update'),
	'orgs.updateAppStoreProfile': podioSchemaEntry('orgs.updateAppStoreProfile'),
	'questions.answer': podioSchemaEntry('questions.answer'),
	'questions.create': podioSchemaEntry('questions.create'),
	'questions.listAnswers': podioSchemaEntry('questions.listAnswers'),
	'ratings.add': podioSchemaEntry('ratings.add'),
	'ratings.get': podioSchemaEntry('ratings.get'),
	'ratings.getLikeCount': podioSchemaEntry('ratings.getLikeCount'),
	'ratings.getOwn': podioSchemaEntry('ratings.getOwn'),
	'ratings.list': podioSchemaEntry('ratings.list'),
	'ratings.listAll': podioSchemaEntry('ratings.listAll'),
	'ratings.listLikedBy': podioSchemaEntry('ratings.listLikedBy'),
	'ratings.remove': podioSchemaEntry('ratings.remove'),
	'recurrences.delete': podioSchemaEntry('recurrences.delete'),
	'recurrences.get': podioSchemaEntry('recurrences.get'),
	'recurrences.set': podioSchemaEntry('recurrences.set'),
	'references.countAccessibleBy': podioSchemaEntry(
		'references.countAccessibleBy',
	),
	'references.get': podioSchemaEntry('references.get'),
	'references.listAccessibleBy': podioSchemaEntry(
		'references.listAccessibleBy',
	),
	'references.resolveUrl': podioSchemaEntry('references.resolveUrl'),
	'references.search': podioSchemaEntry('references.search'),
	'reminders.delete': podioSchemaEntry('reminders.delete'),
	'reminders.get': podioSchemaEntry('reminders.get'),
	'reminders.set': podioSchemaEntry('reminders.set'),
	'reminders.snooze': podioSchemaEntry('reminders.snooze'),
	'search.byAppInSpace': podioSchemaEntry('search.byAppInSpace'),
	'search.global': podioSchemaEntry('search.global'),
	'search.globalV2': podioSchemaEntry('search.globalV2'),
	'search.inApp': podioSchemaEntry('search.inApp'),
	'search.inAppV2': podioSchemaEntry('search.inAppV2'),
	'search.inOrg': podioSchemaEntry('search.inOrg'),
	'search.inOrgV2': podioSchemaEntry('search.inOrgV2'),
	'search.inSpace': podioSchemaEntry('search.inSpace'),
	'search.inSpaceV2': podioSchemaEntry('search.inSpaceV2'),
	'spaceMembers.acceptRequest': podioSchemaEntry('spaceMembers.acceptRequest'),
	'spaceMembers.add': podioSchemaEntry('spaceMembers.add'),
	'spaceMembers.countByType': podioSchemaEntry('spaceMembers.countByType'),
	'spaceMembers.end': podioSchemaEntry('spaceMembers.end'),
	'spaceMembers.get': podioSchemaEntry('spaceMembers.get'),
	'spaceMembers.getV2': podioSchemaEntry('spaceMembers.getV2'),
	'spaceMembers.join': podioSchemaEntry('spaceMembers.join'),
	'spaceMembers.list': podioSchemaEntry('spaceMembers.list'),
	'spaceMembers.listByRole': podioSchemaEntry('spaceMembers.listByRole'),
	'spaceMembers.listV2': podioSchemaEntry('spaceMembers.listV2'),
	'spaceMembers.request': podioSchemaEntry('spaceMembers.request'),
	'spaceMembers.update': podioSchemaEntry('spaceMembers.update'),
	'spaces.archive': podioSchemaEntry('spaces.archive'),
	'spaces.create': podioSchemaEntry('spaces.create'),
	'spaces.delete': podioSchemaEntry('spaces.delete'),
	'spaces.get': podioSchemaEntry('spaces.get'),
	'spaces.getAvailableSeats': podioSchemaEntry('spaces.getAvailableSeats'),
	'spaces.getByOrgAndUrlLabel': podioSchemaEntry('spaces.getByOrgAndUrlLabel'),
	'spaces.getByUrl': podioSchemaEntry('spaces.getByUrl'),
	'spaces.listAvailable': podioSchemaEntry('spaces.listAvailable'),
	'spaces.listByOrg': podioSchemaEntry('spaces.listByOrg'),
	'spaces.listTop': podioSchemaEntry('spaces.listTop'),
	'spaces.restore': podioSchemaEntry('spaces.restore'),
	'spaces.update': podioSchemaEntry('spaces.update'),
	'statuses.create': podioSchemaEntry('statuses.create'),
	'statuses.delete': podioSchemaEntry('statuses.delete'),
	'statuses.get': podioSchemaEntry('statuses.get'),
	'statuses.update': podioSchemaEntry('statuses.update'),
	'stream.filterApp': podioSchemaEntry('stream.filterApp'),
	'stream.getApp': podioSchemaEntry('stream.getApp'),
	'stream.getAppV3': podioSchemaEntry('stream.getAppV3'),
	'stream.getGlobal': podioSchemaEntry('stream.getGlobal'),
	'stream.getGlobalV3': podioSchemaEntry('stream.getGlobalV3'),
	'stream.getObject': podioSchemaEntry('stream.getObject'),
	'stream.getObjectEventGroup': podioSchemaEntry('stream.getObjectEventGroup'),
	'stream.getObjectEventGroupByReference': podioSchemaEntry(
		'stream.getObjectEventGroupByReference',
	),
	'stream.getObjectV3': podioSchemaEntry('stream.getObjectV3'),
	'stream.getOrg': podioSchemaEntry('stream.getOrg'),
	'stream.getOrgV3': podioSchemaEntry('stream.getOrgV3'),
	'stream.getSpace': podioSchemaEntry('stream.getSpace'),
	'stream.getSpaceV3': podioSchemaEntry('stream.getSpaceV3'),
	'stream.getUser': podioSchemaEntry('stream.getUser'),
	'stream.getUserV3': podioSchemaEntry('stream.getUserV3'),
	'stream.listObjectEventGroups': podioSchemaEntry(
		'stream.listObjectEventGroups',
	),
	'subscriptions.get': podioSchemaEntry('subscriptions.get'),
	'subscriptions.getByReference': podioSchemaEntry(
		'subscriptions.getByReference',
	),
	'subscriptions.listInactive': podioSchemaEntry('subscriptions.listInactive'),
	'subscriptions.subscribe': podioSchemaEntry('subscriptions.subscribe'),
	'subscriptions.unsubscribe': podioSchemaEntry('subscriptions.unsubscribe'),
	'subscriptions.unsubscribeByReference': podioSchemaEntry(
		'subscriptions.unsubscribeByReference',
	),
	'tags.create': podioSchemaEntry('tags.create'),
	'tags.listByApp': podioSchemaEntry('tags.listByApp'),
	'tags.listByOrg': podioSchemaEntry('tags.listByOrg'),
	'tags.listBySpace': podioSchemaEntry('tags.listBySpace'),
	'tags.listTopByApp': podioSchemaEntry('tags.listTopByApp'),
	'tags.remove': podioSchemaEntry('tags.remove'),
	'tags.searchApp': podioSchemaEntry('tags.searchApp'),
	'tags.searchOrg': podioSchemaEntry('tags.searchOrg'),
	'tags.searchSpace': podioSchemaEntry('tags.searchSpace'),
	'tags.update': podioSchemaEntry('tags.update'),
	'tasks.assign': podioSchemaEntry('tasks.assign'),
	'tasks.complete': podioSchemaEntry('tasks.complete'),
	'tasks.countByReference': podioSchemaEntry('tasks.countByReference'),
	'tasks.create': podioSchemaEntry('tasks.create'),
	'tasks.createLabel': podioSchemaEntry('tasks.createLabel'),
	'tasks.createWithReference': podioSchemaEntry('tasks.createWithReference'),
	'tasks.delete': podioSchemaEntry('tasks.delete'),
	'tasks.deleteLabel': podioSchemaEntry('tasks.deleteLabel'),
	'tasks.get': podioSchemaEntry('tasks.get'),
	'tasks.getOrgSummary': podioSchemaEntry('tasks.getOrgSummary'),
	'tasks.getPersonalSummary': podioSchemaEntry('tasks.getPersonalSummary'),
	'tasks.getReferenceSummary': podioSchemaEntry('tasks.getReferenceSummary'),
	'tasks.getSpaceSummary': podioSchemaEntry('tasks.getSpaceSummary'),
	'tasks.getSummary': podioSchemaEntry('tasks.getSummary'),
	'tasks.getTotals': podioSchemaEntry('tasks.getTotals'),
	'tasks.getTotalsByTime': podioSchemaEntry('tasks.getTotalsByTime'),
	'tasks.incomplete': podioSchemaEntry('tasks.incomplete'),
	'tasks.list': podioSchemaEntry('tasks.list'),
	'tasks.listByReference': podioSchemaEntry('tasks.listByReference'),
	'tasks.listLabels': podioSchemaEntry('tasks.listLabels'),
	'tasks.rank': podioSchemaEntry('tasks.rank'),
	'tasks.removeReference': podioSchemaEntry('tasks.removeReference'),
	'tasks.update': podioSchemaEntry('tasks.update'),
	'tasks.updateDescription': podioSchemaEntry('tasks.updateDescription'),
	'tasks.updateDue': podioSchemaEntry('tasks.updateDue'),
	'tasks.updateLabel': podioSchemaEntry('tasks.updateLabel'),
	'tasks.updateLabels': podioSchemaEntry('tasks.updateLabels'),
	'tasks.updatePrivate': podioSchemaEntry('tasks.updatePrivate'),
	'tasks.updateReference': podioSchemaEntry('tasks.updateReference'),
	'tasks.updateText': podioSchemaEntry('tasks.updateText'),
	'users.deleteProperty': podioSchemaEntry('users.deleteProperty'),
	'users.get': podioSchemaEntry('users.get'),
	'users.getNotificationSetting': podioSchemaEntry(
		'users.getNotificationSetting',
	),
	'users.getNotificationSettings': podioSchemaEntry(
		'users.getNotificationSettings',
	),
	'users.getProfile': podioSchemaEntry('users.getProfile'),
	'users.getProfileField': podioSchemaEntry('users.getProfileField'),
	'users.getProperty': podioSchemaEntry('users.getProperty'),
	'users.getStatus': podioSchemaEntry('users.getStatus'),
	'users.setProperties': podioSchemaEntry('users.setProperties'),
	'users.setProperty': podioSchemaEntry('users.setProperty'),
	'users.updateNotificationSetting': podioSchemaEntry(
		'users.updateNotificationSetting',
	),
	'users.updateNotificationSettings': podioSchemaEntry(
		'users.updateNotificationSettings',
	),
	'users.updateProfile': podioSchemaEntry('users.updateProfile'),
	'users.updateProfileField': podioSchemaEntry('users.updateProfileField'),
	'views.create': podioSchemaEntry('views.create'),
	'views.delete': podioSchemaEntry('views.delete'),
	'views.get': podioSchemaEntry('views.get'),
	'views.list': podioSchemaEntry('views.list'),
	'views.makeDefault': podioSchemaEntry('views.makeDefault'),
	'views.update': podioSchemaEntry('views.update'),
	'views.updateLast': podioSchemaEntry('views.updateLast'),
	'votings.create': podioSchemaEntry('votings.create'),
	'votings.createAnswer': podioSchemaEntry('votings.createAnswer'),
	'votings.delete': podioSchemaEntry('votings.delete'),
	'votings.deleteAnswer': podioSchemaEntry('votings.deleteAnswer'),
	'votings.get': podioSchemaEntry('votings.get'),
	'votings.getItemResult': podioSchemaEntry('votings.getItemResult'),
	'votings.list': podioSchemaEntry('votings.list'),
	'votings.listItemResults': podioSchemaEntry('votings.listItemResults'),
	'votings.listVoters': podioSchemaEntry('votings.listVoters'),
	'votings.reorder': podioSchemaEntry('votings.reorder'),
	'votings.reorderAnswers': podioSchemaEntry('votings.reorderAnswers'),
	'votings.unvote': podioSchemaEntry('votings.unvote'),
	'votings.update': podioSchemaEntry('votings.update'),
	'votings.updateAnswer': podioSchemaEntry('votings.updateAnswer'),
	'votings.updateMany': podioSchemaEntry('votings.updateMany'),
	'votings.vote': podioSchemaEntry('votings.vote'),
	'widgets.clone': podioSchemaEntry('widgets.clone'),
	'widgets.create': podioSchemaEntry('widgets.create'),
	'widgets.delete': podioSchemaEntry('widgets.delete'),
	'widgets.get': podioSchemaEntry('widgets.get'),
	'widgets.list': podioSchemaEntry('widgets.list'),
	'widgets.update': podioSchemaEntry('widgets.update'),
	'widgets.updateOrder': podioSchemaEntry('widgets.updateOrder'),
} satisfies RequiredPluginEndpointSchemas<typeof podioEndpointsNested>;

export const podioEndpointMeta = {
	'actions.get': {
		riskLevel: 'read',
		description: 'Get action. Returns the action with the given id.',
	},
	'appMarket.getShare': {
		riskLevel: 'read',
		description:
			'Get share. Returns the shared app from the app market with the given id. It will also return all comments and fivestar ratings of the app.',
	},
	'appMarket.getShareByReference': {
		riskLevel: 'read',
		description:
			'Get share by reference. Returns the shares of the given object. The active users shares will be first followed by other users shares. Besides that the shares will be sorted descending by when they were shared.',
	},
	'appMarket.install': {
		riskLevel: 'write',
		description:
			'Install share. Installs the share with the given id on the space.',
	},
	'appMarket.listCategories': {
		riskLevel: 'read',
		description:
			'Get categories. Returns the categories available in the system. Rate limit: Limit A (250 calls an hour).',
	},
	'appMarket.listOrgsWithPrivateShares': {
		riskLevel: 'read',
		description:
			'Get orgs with private shares. Returns all the orgs, that the user is member of, and that has shared private apps.',
	},
	'appMarket.listOwnShares': {
		riskLevel: 'read',
		description:
			'Get own shares. Returns all the apps that the active user has shared.',
	},
	'appMarket.listRecommendedShares': {
		riskLevel: 'read',
		description:
			'Get recommended shares. Returns the recommended apps in the app market for the given "area". Current areas are: "web" and "mobile". Rate limit: Limit A (250 calls an hour).',
	},
	'appMarket.listSharesByAuthor': {
		riskLevel: 'read',
		description:
			'Get shares by author. Returns all the apps in the app market created by the given user in the given language.',
	},
	'appMarket.listSharesByCategory': {
		riskLevel: 'read',
		description:
			'Get shares by category. Returns the apps in the app market in the given category and language. Rate limit: Limit A (250 calls an hour).',
	},
	'appMarket.listTopShares': {
		riskLevel: 'read',
		description:
			'Get top shares. Returns the top apps in the app market in the given language.',
	},
	'appMarket.share': {
		riskLevel: 'destructive',
		description:
			'Share app. Shares the app or pack in the app market. It publishes the app to the Podio App Market. It makes something reachable outside the workspace.',
	},
	'appMarket.unshare': {
		riskLevel: 'destructive',
		description:
			'Unshare app. Unshares the given app from the app market. It takes the app off the Podio App Market.',
	},
	'appMarket.updateShare': {
		riskLevel: 'destructive',
		description:
			'Update share. Updates the share with changes to abstract, description, etc. It changes an app published to the Podio App Market. It makes something reachable outside the workspace.',
	},
	'apps.activate': {
		riskLevel: 'write',
		description:
			'Activate app. Activates a deactivated app. This puts the app back in the app navigator and allows insertion of new items.',
	},
	'apps.addField': {
		riskLevel: 'destructive',
		description:
			'Add new app field. Adds a new field to an app. It changes how every future item in the app is handled.',
	},
	'apps.create': {
		riskLevel: 'write',
		description: 'Add new app. Creates a new app on a space.',
	},
	'apps.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivate app. Deactivates the app with the given id. This removes the app from the app navigator, and disables insertion of new items. It hides the app and its items from everyone in the space.',
	},
	'apps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete app. Deletes the app with the given id. This will delete all items, widgets, filters and shares on the app. This operation is not reversible. Podio's API has no way to restore it.",
	},
	'apps.deleteField': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete app field. Deletes a field on an app. When deleting a field any new items and updates to existing items will not have this field present. For existing items, the field will still be presented when viewing the item. Podio's API has no way to restore it.",
	},
	'apps.get': {
		riskLevel: 'read',
		description:
			'Get app. Gets the definition of an app and can include configuration and fields. This method will always return the latest revision of the app definition. Works with app authentication.',
	},
	'apps.getByLabels': {
		riskLevel: 'read',
		description:
			'Get app by org label, space label and app label. Returns app based on the provided org_label, space_label and app_label. Works with app authentication.',
	},
	'apps.getByUrlLabel': {
		riskLevel: 'read',
		description:
			'Get app on space by URL label. Returns the app on the given space with the given URL label.',
	},
	'apps.getDependencies': {
		riskLevel: 'read',
		description:
			'Get app dependencies. Returns the apps that the given app depends on. Works with app authentication.',
	},
	'apps.getField': {
		riskLevel: 'read',
		description: 'Get app field. Returns a single field from an app.',
	},
	'apps.getInverseDependencies': {
		riskLevel: 'read',
		description:
			'Get app inverse dependencies. Returns the apps that depend on the given app_id. The input is an app id, and the output is a list of all apps in all workspaces with a field that references the given app. Works with app authentication.',
	},
	'apps.getSpaceDependencies': {
		riskLevel: 'read',
		description:
			'Get space app dependencies. Returns all the active apps on the space along with their dependencies. The dependencies are only one level deep.',
	},
	'apps.install': {
		riskLevel: 'write',
		description:
			'Install app. Installs the app with the given id on the space.',
	},
	'apps.list': {
		riskLevel: 'read',
		description: 'Get all apps. Returns all the apps for the active user.',
	},
	'apps.listBySpace': {
		riskLevel: 'read',
		description:
			'Get apps by space. Returns all the apps on the space that are visible. The apps are sorted by any custom ordering and else by name.',
	},
	'apps.listFeatures': {
		riskLevel: 'read',
		description:
			'Get features. Returns the features that the given apps and optionally space includes.',
	},
	'apps.listTop': {
		riskLevel: 'read',
		description:
			'Get top apps. Returns the top apps for the active user. This is the apps that the user have interacted with the most.',
	},
	'apps.listTopForOrg': {
		riskLevel: 'read',
		description:
			'Get top apps for organization. Returns the top apps for the user inside the given organization.',
	},
	'apps.searchIcons': {
		riskLevel: 'read',
		description: 'Get icon suggestions.',
	},
	'apps.update': {
		riskLevel: 'destructive',
		description:
			'Update app. Updates an app. The update can contain an new configuration for the app, addition of new fields as well as updates to the configuration of existing fields. Fields not included will not be deleted. To delete a field use the "delete field" operation. When adding/updating/deleting apps and fields, it can be simpler to only update the app config here and add/update/remove fields using the field/`field_id` sub resource. It changes how every future item in the app is handled. Its `fields_to_delete` deletes fields, and with `delete_values` their values on every item.',
	},
	'apps.updateDescription': {
		riskLevel: 'write',
		description:
			'Update app description. Updates the app with a new description.',
	},
	'apps.updateField': {
		riskLevel: 'destructive',
		description:
			'Update an app field. Updates the configuration of an app field. The type of the field cannot be updated, only the configuration. It changes how every future item in the app is handled.',
	},
	'apps.updateOrder': {
		riskLevel: 'write',
		description:
			'Update app order. Updates the order of the apps on the space. It should post all the apps from the space in the order required.',
	},
	'apps.updateUsage': {
		riskLevel: 'write',
		description:
			'Update app usage instructions. Updates the usage instructions for the app.',
	},
	'apps.updateV2': {
		riskLevel: 'destructive',
		description:
			'Update app v2. Updates an app. The update can contain an new configuration for the app, addition of new fields as well as updates to the configuration of existing fields. Fields not included will not be deleted. To delete a field use the "delete field" operation. When adding/updating/deleting apps and fields, it can be simpler to only update the app config here and add/update/remove fields using the field/`field_id` sub resource. It changes how every future item in the app is handled. Its `fields_to_delete` deletes fields, and with `delete_values` their values on every item.',
	},
	'batches.get': {
		riskLevel: 'read',
		description: 'Get batch. Returns the batch with the given id.',
	},
	'batches.list': {
		riskLevel: 'read',
		description:
			'Get batches. Returns the batches created by the user. The batches are sorted descending by date of creation.',
	},
	'batches.listRunning': {
		riskLevel: 'read',
		description:
			'Get running batches. Returns the currently running batches on the given reference. The reference can either be a space or an app. The plugin can either be "app_import", "app_export", "space_contact_import" or "app_content".',
	},
	'calendar.filterApp': {
		riskLevel: 'read',
		description:
			'Filter app calendar. Returns the calendar for the given app filtered using the item filters.',
	},
	'calendar.getApp': {
		riskLevel: 'read',
		description:
			'Get app calendar. Returns the items and tasks that are related to the given app. Works with app authentication.',
	},
	'calendar.getAppIcal': {
		riskLevel: 'read',
		description:
			"Get app calendar as iCal. Returns the app calendar in the iCal format 90 days into the future. The `token` in the URI refers to the user's calendar_code (the code in the user's iCal feed link). This plugin's answers leave `calendar_code` out of users.getStatus, since the code opens the feed without a sign-in, so the caller supplies it.",
	},
	'calendar.getExport': {
		riskLevel: 'read',
		description:
			'Get global export. Returns the calendar export set up for the linked account: which external calendar Podio syncs to and what it sends.',
	},
	'calendar.getExportByReference': {
		riskLevel: 'read',
		description:
			'Get export by ref. Returns the current export for the current linked account and ref.',
	},
	'calendar.getGlobal': {
		riskLevel: 'read',
		description:
			'Get global calendar. Returns all items that the user have access to and all tasks that are assigned to the user. The items and tasks can be filtered by a list of space ids, but tasks without a reference will always be returned.',
	},
	'calendar.getGlobalIcal': {
		riskLevel: 'read',
		description:
			"Get global calendar as iCal. Returns the user's global calendar in the iCal format 90 days into the future. The `token` in the URI refers to the user's calendar_code (the code in the user's iCal feed link). This plugin's answers leave `calendar_code` out of users.getStatus, since the code opens the feed without a sign-in, so the caller supplies it.",
	},
	'calendar.getItemFieldIcal': {
		riskLevel: 'read',
		description:
			'Get item field calendar as iCal. Returns the calendar for the given date field of the given item in the iCal format.',
	},
	'calendar.getLinkedAccount': {
		riskLevel: 'read',
		description:
			'Get linked account calendar. Returns the events in the primary calendar of the linked account in the given interval.',
	},
	'calendar.getPersonalSummary': {
		riskLevel: 'read',
		description:
			'Get calendar summary for personal. Returns the calendar summary for personal tasks and personal spaces and sub-orgs.',
	},
	'calendar.getSpace': {
		riskLevel: 'read',
		description:
			'Get space calendar. Returns all items and tasks that the user have access to in the given space. Tasks with reference to other spaces are not returned or tasks with no reference.',
	},
	'calendar.getSpaceIcal': {
		riskLevel: 'read',
		description:
			"Get space calendar as iCal. Returns the space calendar in the iCal format 90 days into the future. The `token` in the URI refers to the user's calendar_code (the code in the user's iCal feed link). This plugin's answers leave `calendar_code` out of users.getStatus, since the code opens the feed without a sign-in, so the caller supplies it.",
	},
	'calendar.getSpaceSummary': {
		riskLevel: 'read',
		description:
			'Get calendar summary for space. Returns the calendar summary for the given space for the active user.',
	},
	'calendar.getSummary': {
		riskLevel: 'read',
		description:
			'Get calendar summary. Returns the calendar summary for the active user.',
	},
	'calendar.getTaskIcal': {
		riskLevel: 'read',
		description:
			'Get task calendar as iCal. Returns the calendar for the given task in the iCal format.',
	},
	'calendar.listExports': {
		riskLevel: 'read',
		description:
			'Get global exports. Returns the exports configured for the global calendar.',
	},
	'calendar.listExportsByReference': {
		riskLevel: 'read',
		description:
			'Get exports by reference. Returns the calendar exports for the given reference. Valid reference types are "app" and "space".',
	},
	'calendar.moveExternalEvent': {
		riskLevel: 'write',
		description:
			'Move external calendar event. Move event in external calendar linked by linked_account.',
	},
	'calendar.updateEvent': {
		riskLevel: 'write',
		description:
			'Update calendar event. Update the calendar event with the given UID with a new start and end time. All dates and times should be given in the users local timezone.',
	},
	'calendar.updateExternalEventDuration': {
		riskLevel: 'write',
		description:
			'Update external calendar event duration. Change duration of external event.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description:
			'Add comment to object. Adds a new comment to the object of the given type and id, f.ex. item 1. It posts where other people see it, and Podio notifies them. Works with app authentication.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a comment. Deletes a comment made by a user. This can be used to retract a comment that was made and which the user regrets. Podio's API has no way to restore it. Works with app authentication.",
	},
	'comments.get': {
		riskLevel: 'read',
		description:
			'Get a comment. Returns the contents of a comment. It is not possible to see where the comment was made, only the comment itself. Works with app authentication.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Get comments on object. Used to retrieve the comments that have been made on an object of the given type and with the given id. It returns a list of the comments sorted in ascending order by time created. Works with app authentication.',
	},
	'comments.listRevisions': {
		riskLevel: 'read',
		description:
			'Get comment revisions. Returns all the revisions on the given comment, including the current revision. Revisions are returned with the oldest first.',
	},
	'comments.update': {
		riskLevel: 'write',
		description:
			'Update a comment. Updates an already created comment. This should only be used to correct spelling and grammatical mistakes in the comment. Works with app authentication.',
	},
	'contacts.createSpaceContact': {
		riskLevel: 'write',
		description:
			'Create space contact. Creates a new space contact for use by everyone on the space. Works with app authentication.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete contact(s). Deletes the contact(s) with the given id(s). It is currently only allowed to delete contacts of type "space". Podio\'s API has no way to restore it. Works with app authentication.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description:
			'Get contact(s). Returns all the contact details about the contact(s) with the given profile id(s). Profile ids can be separated by comma.',
	},
	'contacts.getLinkedAccountContact': {
		riskLevel: 'read',
		description:
			'Get linked account contact. Loads the contact from the given linked account with the given external id. The linked account must support the "contacts" capability.',
	},
	'contacts.getSpaceTotals': {
		riskLevel: 'read',
		description:
			'Get space contact totals. Returns the total number of contacts on the space.',
	},
	'contacts.getTotals': {
		riskLevel: 'read',
		description:
			'Get contact totals. Returns the total number of contacts for the active user.',
	},
	'contacts.getTotalsV3': {
		riskLevel: 'read',
		description:
			'Get contact totals (v3). Returns the total number of contacts for the active user.',
	},
	'contacts.getUser': {
		riskLevel: 'read',
		description:
			'Get user contact. Returns the contact with the given user id.',
	},
	'contacts.getUserField': {
		riskLevel: 'read',
		description:
			'Get user contact field. Returns the value of a contact with the specific field. For the possible keys to use, see the area.',
	},
	'contacts.getVcard': {
		riskLevel: 'read',
		description: 'Get vCard. Returns the vCard for the given contact.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'Get contacts. Used to get a list of contacts for the user.',
	},
	'contacts.listByApp': {
		riskLevel: 'read',
		description:
			'Get space contacts on app. Returns all the space contacts referenced by the given app. Works with app authentication.',
	},
	'contacts.listByOrg': {
		riskLevel: 'read',
		description:
			'Get organization contacts. Returns all the profiles of the users contacts on the given organization. For the details of the possible return values, see the area.',
	},
	'contacts.listBySpace': {
		riskLevel: 'read',
		description:
			'Get space contacts. Returns all the profiles of the users contacts on the given space. For the details of the possible return values, see the area.',
	},
	'contacts.listLinkedAccountContacts': {
		riskLevel: 'read',
		description:
			'Get linked account contacts. Loads the contacts from the given linked account. The linked account must support the "contacts" capability.',
	},
	'contacts.listSkills': {
		riskLevel: 'read',
		description:
			'Get skills. Returns the skills of related contacts, ordered by most frequently used.',
	},
	'contacts.update': {
		riskLevel: 'write',
		description:
			'Update contact. Updates the contact with the given profile id. It is currently only possible to update contacts of type "space". Works with app authentication.',
	},
	'contacts.updateField': {
		riskLevel: 'write',
		description:
			'Update contact field. Updates the given field on the given contact. Updates are currently only allowed from contacts of type "space". Works with app authentication.',
	},
	'conversations.addParticipants': {
		riskLevel: 'destructive',
		description:
			'Add participants. Adds new participants to the conversation. It posts where other people see it, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users).',
	},
	'conversations.addParticipantsV2': {
		riskLevel: 'destructive',
		description:
			'Add participants V2. Adds new participants to the conversation. It posts where other people see it, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users).',
	},
	'conversations.countFlagged': {
		riskLevel: 'read',
		description:
			'Get flagged conversation counts. Returns the number of conversations with the given flag.',
	},
	'conversations.create': {
		riskLevel: 'destructive',
		description:
			'Create conversation. Creates a new conversation with a list of users. Once a conversation is started, the participants cannot (yet) be changed. It posts where other people see it, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users).',
	},
	'conversations.createOnObject': {
		riskLevel: 'destructive',
		description:
			'Create conversation on object. Creates a new conversation on the given object. Works similarly to the create notification method in other regards. It posts where other people see it, and Podio notifies them.',
	},
	'conversations.createV2': {
		riskLevel: 'destructive',
		description:
			'Create conversation v2. Creates a new conversation with a list of users. Once a conversation is started, the participants cannot (yet) be changed. It posts where other people see it, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users).',
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			'Get conversation. Gets the conversation including participants with the the given id. Only participants in the conversation is allowed to view the conversation.',
	},
	'conversations.getDirect': {
		riskLevel: 'read',
		description:
			'Get existing direct conversation. Returns the existing direct conversation with the user. If none exists a 404 will be returned.',
	},
	'conversations.getEvent': {
		riskLevel: 'read',
		description: 'Get conversation event. Returns data about the given event.',
	},
	'conversations.leave': {
		riskLevel: 'destructive',
		description:
			'Leave conversation. Leave the given conversation. You lose the conversation until someone adds you back.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'Get conversations. Returns all the users conversations ordered by time of the last event.',
	},
	'conversations.listEvents': {
		riskLevel: 'read',
		description:
			'Get conversation events. Returns the events on the conversation.',
	},
	'conversations.listFlagged': {
		riskLevel: 'read',
		description:
			'Get flagged conversations. Returns the conversations with the given flag.',
	},
	'conversations.listOnObject': {
		riskLevel: 'read',
		description:
			'Get conversations on object. Returns a list of all the conversations on the object that the active user is part of.',
	},
	'conversations.markAllRead': {
		riskLevel: 'write',
		description:
			'Mark all conversations as read. Marks all the users conversations as read.',
	},
	'conversations.markRead': {
		riskLevel: 'write',
		description: 'Mark conversation as read. Mark the conversation as read.',
	},
	'conversations.markUnread': {
		riskLevel: 'write',
		description:
			'Mark conversation as unread. Mark the conversation as unread.',
	},
	'conversations.reply': {
		riskLevel: 'destructive',
		description:
			'Reply to conversation. Creates a reply to the conversation. It posts where other people see it, and Podio notifies them.',
	},
	'conversations.replyV2': {
		riskLevel: 'destructive',
		description:
			'Reply to conversation V2. Creates a reply to the conversation. Returns the conversation event this generates. It posts where other people see it, and Podio notifies them.',
	},
	'conversations.search': {
		riskLevel: 'read',
		description:
			'Search conversations. Returns the users conversations that match the given text ordered by time of the last event. By default it searches the conversation subject and messages. Passing a query parameter of participants=true searches the participants names/emails instead.',
	},
	'conversations.star': {
		riskLevel: 'write',
		description:
			'Star conversation. Star the given conversation. If the conversation is already starred, nothing will happen.',
	},
	'conversations.unstar': {
		riskLevel: 'write',
		description: 'Unstar conversation. Removes the star from the conversation.',
	},
	'devices.installApp': {
		riskLevel: 'write',
		description:
			'Install app on mobile device. Pushes the app to the active users mobile phone(s).',
	},
	'email.exportContactForReference': {
		riskLevel: 'write',
		description:
			'Export email contact for reference to linked account. Exports the email contact for the given reference and name to the linked account given in the body.',
	},
	'email.exportGlobalContact': {
		riskLevel: 'write',
		description:
			'Export global email contact to linked account. Exports the email contact for the given name to the linked account given in the body.',
	},
	'email.getAppConfig': {
		riskLevel: 'read',
		description:
			'Get app email configuration. Returns the current email configuration for the given app.',
	},
	'email.getContactForReference': {
		riskLevel: 'read',
		description:
			'Get email contact for reference. Return the email contact for the given reference and name.',
	},
	'email.getContactForReferenceVcard': {
		riskLevel: 'read',
		description:
			'Get email contact for reference as vcard. Return the email contact for the given reference and name.',
	},
	'email.getGlobalContact': {
		riskLevel: 'read',
		description:
			'Get global contact. Returns the email contact for the given name.',
	},
	'email.getGlobalContactVcard': {
		riskLevel: 'read',
		description:
			'Get global email contact as vcard. Returns the email contact as a vcard for the given name.',
	},
	'email.getGroups': {
		riskLevel: 'read',
		description:
			'Get groups. Returns the subscription status for all the email groups.',
	},
	'email.updateAppConfig': {
		riskLevel: 'destructive',
		description:
			'Update app email configuration. Updates the app email configuration. It changes what happens to every email sent to the app.',
	},
	'email.updateGroups': {
		riskLevel: 'write',
		description:
			'Update groups. Updates the email groups the user is subscribed to.',
	},
	'embeds.create': {
		riskLevel: 'write',
		description:
			'Add an embed. Grabs metadata and returns metadata for the given url such as title, description and thumbnails. Works with app authentication.',
	},
	'files.attach': {
		riskLevel: 'write',
		description:
			'Attach file. Attaches the uploaded file to the given object. Valid objects are "status", "item", "comment", "space", or "task". Works with app authentication.',
	},
	'files.copy': {
		riskLevel: 'write',
		description:
			'Copy file. Copies the file, which makes it available for attaching to another object. The external_id of the new file will be "file_`old_file_id`", f.ex. "file_1234". Works with app authentication.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete file. Deletes the file with the given id. Podio's API has no way to restore it. Works with app authentication.",
	},
	'files.download': {
		riskLevel: 'read',
		description:
			"Download file. Downloads a file's contents from files.podio.com (the file's `link`), with the access token. Works with app authentication.",
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Get file. Returns the file with the given id. Works with app authentication.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'Get files. Returns a list of all files matching the given filters and sorted by the specified attribute.',
	},
	'files.listByApp': {
		riskLevel: 'read',
		description:
			'Get files on app. Returns all the files related to the items in the application. This includes files both on the item itself and in comments on the item. Works with app authentication.',
	},
	'files.listBySpace': {
		riskLevel: 'read',
		description:
			'Get files on space. Returns all the files on the space order by the file name.',
	},
	'files.listLatestBySpace': {
		riskLevel: 'read',
		description:
			'Get latest files on space. Returns the latest files on the space order descending by the date the file was uploaded.',
	},
	'files.listLinkedAccount': {
		riskLevel: 'read',
		description:
			'Get linked account files. Returns a list of all linked account files and folders associated with the given linked_account_id.',
	},
	'files.replace': {
		riskLevel: 'destructive',
		description:
			'Replace file. Marks the current file as an replacement for the old file. Only files with type of "attachment" can be replaced. It replaces the file everywhere it is attached. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'files.update': {
		riskLevel: 'write',
		description:
			'Update file. Used to update the description of the file. Works with app authentication.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Upload file. Uploads a new file. After upload the file can either be attached directly to a file using the attach operation, used to replace an existing file using the replace operation or used as file id when posting a new object. We use multipart/form-data for the request format, since most uploaded files are binary. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'files.uploadLinkedAccount': {
		riskLevel: 'write',
		description:
			'Upload linked account file. Uploads a linked account file for the given linked_account_id. After upload the file can either be attached directly to a file using the attach operation, used to replace an existing file using the replace operation or used as file id when posting a new object.',
	},
	'flows.create': {
		riskLevel: 'destructive',
		description:
			'Add new flow. Creates a new flow on the given reference. Only valid reference is "app". It adds an automation that runs on every matching item (it can create items or tasks and send messages).',
	},
	'flows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete flow. Delete the flow with the given id. Podio's API has no way to restore it.",
	},
	'flows.get': {
		riskLevel: 'read',
		description: 'Get flow by id. Returns the flow with the given id.',
	},
	'flows.getContext': {
		riskLevel: 'read',
		description:
			'Get flow context. Returns the possible attributes on the given flow.',
	},
	'flows.list': {
		riskLevel: 'read',
		description: 'Get flows. Get all the flows on the given ref.',
	},
	'flows.listAttributes': {
		riskLevel: 'read',
		description:
			"Get possible attributes. Get's the possible attributes to use as variables for a given effect attribute.",
	},
	'flows.listEffectAttributes': {
		riskLevel: 'read',
		description:
			"Get effect attributes. Get's the effect attributes for the effect.",
	},
	'flows.update': {
		riskLevel: 'destructive',
		description:
			'Update flow. Updates the flow. The type cannot be changed. It changes an automation that runs on every matching item.',
	},
	'forms.activate': {
		riskLevel: 'destructive',
		description:
			'Activate form. Enables the form with the given id. Only disabled forms can be enabled, which makes it once again possible to create items in the app using the form. It turns on a webform that anyone on its domains can submit. It makes something reachable outside the workspace.',
	},
	'forms.create': {
		riskLevel: 'destructive',
		description:
			'Create form. Creates a new form on the app. It creates a webform that anyone on the listed domains can submit. It makes something reachable outside the workspace.',
	},
	'forms.deactivate': {
		riskLevel: 'write',
		description:
			'Deactivate form. Disables the form with given id. This makes it impossible to create new items using the form. Instead, a message about the form being disabled is shown.',
	},
	'forms.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete form. Deletes the form with the given id. Podio's API has no way to restore it.",
	},
	'forms.get': {
		riskLevel: 'read',
		description:
			'Get form. Returns the form with the given id. Works with app authentication.',
	},
	'forms.list': {
		riskLevel: 'read',
		description:
			'Get forms. Returns all the active forms on the given app. Works with app authentication.',
	},
	'forms.update': {
		riskLevel: 'destructive',
		description:
			'Update form. Updates the form with new settings, domains, fields, etc. It changes a webform that anyone on its domains can submit. It makes something reachable outside the workspace.',
	},
	'friends.remove': {
		riskLevel: 'destructive',
		description:
			'Remove friend(s). Remove from friend(s) the user(s) with the given user id(s). If more than one, user ids are comma separated. It removes the people from your contacts.',
	},
	'grants.count': {
		riskLevel: 'read',
		description:
			'Count grants on object. Returns the count of grants on the given object.',
	},
	'grants.create': {
		riskLevel: 'destructive',
		description:
			'Create grant. Create a grant on the given object to the given users. It shares the object with the listed people and sends them your message. It can invite people by email (contact identifiers of type `mail` invite non-Podio users).',
	},
	'grants.getOwn': {
		riskLevel: 'read',
		description:
			'Get own grant information. Return the grant information for the active user, if any.',
	},
	'grants.list': {
		riskLevel: 'read',
		description:
			'Get grants on object. Returns the grants on the given object.',
	},
	'grants.listOwnOnOrg': {
		riskLevel: 'read',
		description:
			'Get own grants on org. Returns all the grants for the current user on the given organization.',
	},
	'grants.listToUserOnSpace': {
		riskLevel: 'read',
		description:
			'Get grants to user on space. Returns all the grants for the user on the given space.',
	},
	'grants.remove': {
		riskLevel: 'destructive',
		description:
			"Remove grant. Removes the grant from the given user on the given object. It takes away the person's access to the object.",
	},
	'grants.removeAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove all grants. Removes all grants on the object with the given type and id. It takes away everyone's access to the object. Podio's API has no way to restore it.",
	},
	'grants.update': {
		riskLevel: 'destructive',
		description:
			'Update grant. Updates the grant with a new access level. App sharing updates are not allowed in this API. It changes what a person can do with a shared object.',
	},
	'hooks.create': {
		riskLevel: 'destructive',
		description:
			"Create hook. Create a new hook on the given object. See the area for details. Once verified, it sends the app's or space's events (ids) to the URL you give. Works with app authentication.",
	},
	'hooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete hook. Deletes the hook with the given id. Podio's API has no way to restore it.",
	},
	'hooks.list': {
		riskLevel: 'read',
		description:
			'Get hooks. Returns the hooks on the object. Works with app authentication.',
	},
	'hooks.requestVerification': {
		riskLevel: 'write',
		description:
			'Request hook verification. Request the hook to be validated. This will cause the hook to send a request to the URL with the parameter "type" set to "hook.verify" and "code" set to the verification code. The endpoint must then call the validate method with the code to complete the verification. Works with app authentication.',
	},
	'hooks.validateVerification': {
		riskLevel: 'destructive',
		description:
			'Validate hook verification. Validates the hook using the code received from the verify call. On successful validation the hook will become active. It turns the hook on: Podio starts calling its URL with events.',
	},
	'importer.getInfo': {
		riskLevel: 'read',
		description:
			'Get info. Returns the import information about the given file.',
	},
	'importer.importItems': {
		riskLevel: 'destructive',
		description:
			'Import app items. Imports the file into the given app. It creates (or updates) an item for every row of the file. Rate limit: Limit A (250 calls an hour).',
	},
	'importer.importSpaceContacts': {
		riskLevel: 'destructive',
		description:
			'Import space contacts. Imports the given file into the space contacts on the given space. It creates a space contact for every row of the file. Rate limit: Limit A (250 calls an hour).',
	},
	'importer.preview': {
		riskLevel: 'read',
		description: 'Get preview. Returns a preview for the given row.',
	},
	'integrations.create': {
		riskLevel: 'destructive',
		description:
			'Create integration. Creates a new integration on the app. It starts syncing items into the app from an outside source.',
	},
	'integrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete integration. Deletes the integration from the given app. Podio's API has no way to restore it.",
	},
	'integrations.get': {
		riskLevel: 'read',
		description: 'Get integration. Returns the integration with the given id.',
	},
	'integrations.listFields': {
		riskLevel: 'read',
		description:
			'Get available fields. Returns the fields available from the configuration.',
	},
	'integrations.update': {
		riskLevel: 'destructive',
		description:
			'Update integration. Updates the configuration of the integration. The configuration depends on the type of integration. It changes how items are synced into the app from an outside source.',
	},
	'integrations.updateMapping': {
		riskLevel: 'destructive',
		description:
			'Update integration mapping. Updates the mapping between the fields of the app and the fields available from the integration. It changes how every synced record maps to app fields.',
	},
	'items.calculate': {
		riskLevel: 'read',
		description:
			'Calculate. Performs a calculation on the given app. The calculation is made up of 4 parts; aggreation, formula, grouping and filtering, and each part will be documented below. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'items.clone': {
		riskLevel: 'write',
		description:
			'Clone item. Clones the given item creating a new item with identical values in the same app.',
	},
	'items.count': {
		riskLevel: 'read',
		description:
			'Get item count. Returns the number of items on app matching a given saved view or set of filter(s). Works with app authentication.',
	},
	'items.create': {
		riskLevel: 'write',
		description:
			'Add new item. Adds a new item to the given app. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'items.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete item. Deletes an item and removes it from all views. The item can no longer be retrieved. Podio's API has no way to restore it. Rate limit: Limit A (250 calls an hour). Works with app authentication.",
	},
	'items.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Bulk delete items. Deletes items from a given app based in bulk and removes them from all views. The data can no longer be retrieved. It deletes every item the ids, view or filters match, and removes them from all views. Podio's API has no way to restore it. Rate limit: Limit A (250 calls an hour).",
	},
	'items.deleteReference': {
		riskLevel: 'destructive',
		description:
			'Delete item reference. Removes the reference from the item if any. It removes the item from the object it was attached to. Works with app authentication.',
	},
	'items.export': {
		riskLevel: 'write',
		description:
			'Export items. Creates a batch for exporting the items. Valid exporters are currently "xls" and "xlsx". Rate limit: Limit A (250 calls an hour).',
	},
	'items.exportXlsx': {
		riskLevel: 'read',
		description:
			'Get items as Xlsx. Returns the items in the Xlsx format. Rate limit: Limit A (250 calls an hour).',
	},
	'items.filter': {
		riskLevel: 'read',
		description:
			'Filter items. Filters the items and returns the matching items. Full details of the filtering options available can be found in the "Views" area. Rate limit: Limit A (250 calls an hour).',
	},
	'items.filterByView': {
		riskLevel: 'read',
		description:
			'Filter items by view. Retrieves the items in the app based on the given view. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'items.findReferenceable': {
		riskLevel: 'read',
		description:
			'Find referenceable items. Used to find possible items for a given application field. It searches the relevant apps for items matching the given text. Works with app authentication.',
	},
	'items.get': {
		riskLevel: 'read',
		description:
			'Get item. Returns the item with the specified id. Works with app authentication.',
	},
	'items.getAppValues': {
		riskLevel: 'read',
		description:
			'Get app values. Used to get the distinct values for all items in an app. Will return a list of the distinct item creators, as well as a list of the possible values for fields of type "state", "member", "app", "number", "calculation", "progress" and "question". Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'items.getByAppItemId': {
		riskLevel: 'read',
		description:
			'Get item by app_item_id. Returns the full item by its app_item_id, which is a unique ID for items per app. Works with app authentication.',
	},
	'items.getByExternalId': {
		riskLevel: 'read',
		description:
			'Get item by external id. Retrieve an app item with the given external_id. Note: It is the responsibility of the client to ensure that external ids are unique within a given app. If this is not the case and there are more than one items with the same external_id, this operation returns just one of them. Works with app authentication.',
	},
	'items.getClone': {
		riskLevel: 'read',
		description:
			'Get item clone. Return all the values cloned for an item. The values are not saved, but can be used as values for creating a new item.',
	},
	'items.getFieldRange': {
		riskLevel: 'read',
		description:
			'Get field ranges. Returns the range for the given field. Only valid for fields of type "number", "calculation" and "money".',
	},
	'items.getFieldValues': {
		riskLevel: 'read',
		description:
			'Get item field values. Returns the values for a specified field on an item. Works with app authentication.',
	},
	'items.getFieldValuesV2': {
		riskLevel: 'read',
		description:
			'Get item field values v2. Return the values for the given field on the given item. The field can be given either as the id of the field or the external id of the field.',
	},
	'items.getMeetingUrl': {
		riskLevel: 'read',
		description:
			'Get meeting URL. Gets the URL to join the given meeting. If the user is the organizer of the meeting, the meeting will be started and the URL will log in the user automatically.',
	},
	'items.getRecalcStatus': {
		riskLevel: 'read',
		description:
			'Get recalc status for field. Returns the recalc status for the requested calculation field in the item.',
	},
	'items.getReferencePreview': {
		riskLevel: 'read',
		description:
			'Get item preview for field reference. Returns a preview of the item for referencing on the given field. Works with app authentication.',
	},
	'items.getRevision': {
		riskLevel: 'read',
		description:
			'Get item revision. Returns the data about the specific revision on an item. Works with app authentication.',
	},
	'items.getRevisionDiff': {
		riskLevel: 'read',
		description:
			'Get item revision difference. Returns the difference in fields values between the two revisions. Works with app authentication.',
	},
	'items.getTopFieldValues': {
		riskLevel: 'read',
		description:
			'Get top values for field. Returns the top possible values for the given field. This is currently only valid for fields of type "app". Works with app authentication.',
	},
	'items.getValues': {
		riskLevel: 'read',
		description:
			'Get item values. Returns all the values for an item, with the additional data provided by the get item operation. Works with app authentication.',
	},
	'items.getValuesV2': {
		riskLevel: 'read',
		description:
			'Get item values v2. Returns the field values on the given item.',
	},
	'items.listReferences': {
		riskLevel: 'read',
		description:
			'Get item references. Returns up to thousand items that have a reference to the given item. The references are grouped by app. Both the apps and the items are sorted by title. Works with app authentication.',
	},
	'items.listReferencesByField': {
		riskLevel: 'read',
		description:
			'Get references to item by field. Returns all the references to the item from the given field.',
	},
	'items.listRevisions': {
		riskLevel: 'read',
		description:
			'Get item revisions. Returns all the revisions that have been made to an item (up to a maximum of the last 30 revisions). Works with app authentication.',
	},
	'items.rearrange': {
		riskLevel: 'write',
		description:
			"Rearrange item. Update the item's values and/or its (internal) priority. Mostly intended for moving the item card in the card view. Works with app authentication.",
	},
	'items.revertRevision': {
		riskLevel: 'destructive',
		description:
			"Revert item revision. Reverts the change done in the given revision. This restores the changes done between the given revision and the previous revision, overwriting any changes done on the same fields after the revision. It undoes a revision's changes on the item's current values. Works with app authentication.",
	},
	'items.revertToRevision': {
		riskLevel: 'destructive',
		description:
			"Revert to revision. Reverts the item to the values in the given revision. This will undo any changes made after the given revision. It overwrites the item's current values with an earlier revision's. Works with app authentication.",
	},
	'items.setParticipation': {
		riskLevel: 'write',
		description:
			'Set participation. Updates the participation status for the active user on the item.',
	},
	'items.update': {
		riskLevel: 'write',
		description:
			'Update item. Update an already existing item. Values will only be updated for fields included. To delete all values for a field supply an empty array as values for that field. When revision is specified in the body, the update method will check that the changes will no conflict with changes made since that revision. If a conflict is detected, HTTP status code 409 is returned. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'items.updateFieldValues': {
		riskLevel: 'write',
		description:
			'Update item field values. Update the item values for a specific field. The identifier for the field can either be the field_id or the external_id for the field. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'items.updateValues': {
		riskLevel: 'write',
		description:
			'Update item values. Updates all the values for an item. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'layouts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete custom layout. Delete custom badge. Regenerates and returns the default badge. Podio's API has no way to restore it. Works with app authentication.",
	},
	'layouts.get': {
		riskLevel: 'read',
		description:
			'Get layout. Returns the definition of badge layout. Works with app authentication.',
	},
	'layouts.getDefault': {
		riskLevel: 'read',
		description:
			'Get default layout. Returns the definition of a default badge layout. Works with app authentication.',
	},
	'layouts.getItemBadge': {
		riskLevel: 'read',
		description: 'Get badge of the item.',
	},
	'layouts.update': {
		riskLevel: 'destructive',
		description:
			'Update layout. It changes how every item in the app is shown. Works with app authentication.',
	},
	'linkedAccounts.list': {
		riskLevel: 'read',
		description:
			'Get Linked Accounts. Get all linked accounts for the currently logged in user.',
	},
	'notifications.countNew': {
		riskLevel: 'read',
		description:
			'Get inbox new count. Returns the number of unread notifications for the active user.',
	},
	'notifications.get': {
		riskLevel: 'read',
		description:
			'Get notification. Retrieves a single notification grouped similarly to the get notifications operation.',
	},
	'notifications.getSettings': {
		riskLevel: 'read',
		description:
			'Get notification settings. Returns the notification settings for the active user.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			'Get notifications. Returns a list of notifications based on the query parameters. The notifications will be grouped based on their context.',
	},
	'notifications.markAllViewed': {
		riskLevel: 'write',
		description:
			'Mark all notifications as viewed. Marks all the users notifications as viewed.',
	},
	'notifications.markUnviewed': {
		riskLevel: 'write',
		description:
			'Mark notification as unviewed. Mark the notification as unviewed. This will move the notification from the viewed archive to the inbox.',
	},
	'notifications.markUnviewedByReference': {
		riskLevel: 'write',
		description:
			'Mark notifications as unviewed by ref. Marks all notifications on the given object as unviewed.',
	},
	'notifications.markViewed': {
		riskLevel: 'write',
		description:
			'Mark notification as viewed. Mark the notification as viewed. This will move the notification from the inbox to the viewed archive.',
	},
	'notifications.markViewedByReference': {
		riskLevel: 'write',
		description:
			'Mark notifications as viewed by ref. Marks all notifications on the given object as viewed.',
	},
	'notifications.star': {
		riskLevel: 'write',
		description:
			'Star notification. Star the given notification to move it to the star list.',
	},
	'notifications.unstar': {
		riskLevel: 'write',
		description: 'Un-star notification. Removes the star on the notification.',
	},
	'notifications.updateSettings': {
		riskLevel: 'write',
		description:
			'Update notification settings. Updates the notification settings for the user.',
	},
	'oauth.getScope': {
		riskLevel: 'read',
		description:
			'Get scope. Returns the scope of the client, i.e. what references the client has access to and with what permissions (read/write/delete/all). Works with app authentication.',
	},
	'orgs.create': {
		riskLevel: 'write',
		description:
			'Add new organization. Creates a new organization. This call is blocked for ShareFile organisation.',
	},
	'orgs.createAppStoreProfile': {
		riskLevel: 'destructive',
		description:
			"Create organization app store profile. Creates an app store profile for the organization if it doesn't already exist. It creates the organization's public App Market profile. It makes something reachable outside the workspace.",
	},
	'orgs.deleteAppStoreProfile': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete organization app store profile. Deletes the organizations app store profile. Podio's API has no way to restore it.",
	},
	'orgs.deleteMemberRole': {
		riskLevel: 'destructive',
		description:
			"Delete organization member role. Removes the role from the given user on the given organization. It removes the person's admin role in the organization.",
	},
	'orgs.endMembership': {
		riskLevel: 'destructive',
		description:
			'End organization membership. Ends the users membership of all spaces in the organization. In workspaces in the organization where the user is the last admin, other users will be promoted to admins. Workspaces where the user is the only member will be deleted. It removes the person from the organization and every space in it.',
	},
	'orgs.get': {
		riskLevel: 'read',
		description: 'Get organization. Gets the organization with the given id.',
	},
	'orgs.getAppStoreProfile': {
		riskLevel: 'read',
		description:
			'Get organization app store profile. Gets the appstore profile of an organization, if any.',
	},
	'orgs.getByUrl': {
		riskLevel: 'read',
		description:
			'Get organization by URL. Returns the organization with the given full URL. The URL does not have to be truncated to the root, it can be to any resource on the URL.',
	},
	'orgs.getLoginReport': {
		riskLevel: 'read',
		description:
			'Get organization login report. Returns the login report for the organization. This reports list the total number of users and the total number of active users per week.',
	},
	'orgs.getMember': {
		riskLevel: 'read',
		description:
			'Get organization member. Returns the member data for the given user in the given organization.',
	},
	'orgs.getSpaceByUrl': {
		riskLevel: 'read',
		description:
			'Get space by org and URL. Return the space with the given URL on the space. To get the space related to http://company.podio.com/intranet, first lookup the organization on "company" and then the space using this function using the URL "intranet".',
	},
	'orgs.list': {
		riskLevel: 'read',
		description:
			'Get organizations. Returns a list of all the organizations and spaces the user is member of.',
	},
	'orgs.listAdminOrgsByEmail': {
		riskLevel: 'read',
		description:
			'Get Admin Orgs by Email. Get Orgs For which given email is an admin along with free orgs where email is part of.',
	},
	'orgs.listAdmins': {
		riskLevel: 'read',
		description:
			'Get organization admins. Returns the administrators of the organization.',
	},
	'orgs.listAllSpaces': {
		riskLevel: 'read',
		description:
			'Get all spaces on organization. Returns all workspaces in an organization, when the admin viewing this information is not a member of a workspace, the name will not be returned.',
	},
	'orgs.listMemberSpaceMemberships': {
		riskLevel: 'read',
		description:
			'Get space memberships for org member. Returns all space memberships the specified org member has in this organization. If the org admin requesting this information is not a member of any of these workspaces, sensitive information like name and url will not be exposed.',
	},
	'orgs.listMembers': {
		riskLevel: 'read',
		description:
			'Get organization members. Returns the members, both invited and active, of the given organization. This method is only available for organization administrators. For users only invited, only very limited information will be returned for the user and profile.',
	},
	'orgs.listShared': {
		riskLevel: 'read',
		description:
			'Get shared organizations. Returns the organizations and spaces that the logged in user shares with the specified user. The organizations and spaces will be returned sorted by name.',
	},
	'orgs.listSpaces': {
		riskLevel: 'read',
		description:
			'Get spaces on organization. Returns all the spaces for the organization.',
	},
	'orgs.searchMembers': {
		riskLevel: 'read',
		description:
			'Search organization members. Searches organization members by name.',
	},
	'orgs.update': {
		riskLevel: 'destructive',
		description:
			'Update organization. Updates an organization with new name and logo. Note that the URL of the organization will not change even though the name changes. It changes the organization for every member.',
	},
	'orgs.updateAppStoreProfile': {
		riskLevel: 'destructive',
		description:
			"Update organization app store profile. Updates the appstore profile of the organization. It changes the organization's public App Market profile. It makes something reachable outside the workspace.",
	},
	'questions.answer': {
		riskLevel: 'destructive',
		description:
			'Answer question. Answers the question for the given object. The object type can be either "status" or "comment". It posts where other people see it, and Podio notifies them.',
	},
	'questions.create': {
		riskLevel: 'destructive',
		description:
			'Create question. Creates a new question on the given object. Supported object types are "status" and "comment". It posts where other people see it, and Podio notifies them.',
	},
	'questions.listAnswers': {
		riskLevel: 'read',
		description:
			'Get answers. Returns all the answers for the given question on the given object.',
	},
	'ratings.add': {
		riskLevel: 'write',
		description:
			'Add rating. Add a new rating of the user to the object. The rating can be one of many different types. For more details see the area. Ratings can be changed by posting a new rating, and deleted by doing a DELETE.',
	},
	'ratings.get': {
		riskLevel: 'read',
		description:
			'Get rating. Returns the rating value for the given rating type, object and user. Works with app authentication.',
	},
	'ratings.getLikeCount': {
		riskLevel: 'read',
		description:
			'Get like count. Get the number of users who liked the given object.',
	},
	'ratings.getOwn': {
		riskLevel: 'read',
		description:
			'Get rating own. Returns the active users rating value for the given rating type and object.',
	},
	'ratings.list': {
		riskLevel: 'read',
		description:
			'Get ratings. Get the rating average (for fivestar) and totals for the given rating type on the specified object. Works with app authentication.',
	},
	'ratings.listAll': {
		riskLevel: 'read',
		description:
			'Get all ratings. Returns all the ratings for the given object. It will only return the ratings that are enabled for the object. Works with app authentication.',
	},
	'ratings.listLikedBy': {
		riskLevel: 'read',
		description:
			'Get who liked an object. Get a list of profiles of everyone that liked the given object. Works with app authentication.',
	},
	'ratings.remove': {
		riskLevel: 'write',
		description:
			'Remove rating. Removes a previous rating of the given type by the user of the specified object.',
	},
	'recurrences.delete': {
		riskLevel: 'destructive',
		description:
			'Delete recurrence. Deletes the recurrence. It stops the repeats.',
	},
	'recurrences.get': {
		riskLevel: 'read',
		description: 'Get recurrence. Returns the recurrence for the given object.',
	},
	'recurrences.set': {
		riskLevel: 'write',
		description:
			'Create or update recurrence. Creates or updates recurrence on the object.',
	},
	'references.countAccessibleBy': {
		riskLevel: 'read',
		description:
			'Count user profiles with access to object. Returns the number of other users with access to the given object.',
	},
	'references.get': {
		riskLevel: 'read',
		description: 'Get reference. Returns information about the reference.',
	},
	'references.listAccessibleBy': {
		riskLevel: 'read',
		description:
			"Get user profiles with access to object. Returns user profiles who have access to an object, either because they have been explicitly granted access to it or because they are members of the object's workspace.",
	},
	'references.resolveUrl': {
		riskLevel: 'read',
		description:
			'Resolve URL. Resolves the url given in the parameter to a reference. If the URL could not be resolved, status code 404 will be returned. If the user does not have access to the URL, status code 403 will be returned.',
	},
	'references.search': {
		riskLevel: 'read',
		description:
			'Search references. Search for references for use in various contexts.',
	},
	'reminders.delete': {
		riskLevel: 'write',
		description:
			'Delete Reminder. Deletes the reminder, if any, on the given object.',
	},
	'reminders.get': {
		riskLevel: 'read',
		description: 'Get reminder. Returns the reminder for the given object.',
	},
	'reminders.set': {
		riskLevel: 'write',
		description:
			'Create or update reminder. Creates or updates the reminder on a object.',
	},
	'reminders.snooze': {
		riskLevel: 'write',
		description: 'Snooze Reminder. Snoozes the reminder for 10 minutes.',
	},
	'search.byAppInSpace': {
		riskLevel: 'read',
		description:
			'Search by app in space. Searches in all items, files, and tasks in the app and space. Rate limit: Limit A (250 calls an hour).',
	},
	'search.global': {
		riskLevel: 'read',
		description:
			'Search globally. Searches in all items, statuses, profiles, files, meetings and non-private tasks. The objects will be returned sorted descending by the time the object was created. Rate limit: Limit A (250 calls an hour).',
	},
	'search.globalV2': {
		riskLevel: 'read',
		description:
			'Search globally v2. Searches in all conversations, profiles, statuses, items, files, and tasks. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour).',
	},
	'search.inApp': {
		riskLevel: 'read',
		description:
			'Search in app. Searches in all items and tasks in the app. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'search.inAppV2': {
		riskLevel: 'read',
		description:
			'Search in application v2. Searches in all items, files, and tasks in the application. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour).',
	},
	'search.inOrg': {
		riskLevel: 'read',
		description:
			'Search in organization. Searches in all items, statuses and non-private tasks in the organization. Rate limit: Limit A (250 calls an hour).',
	},
	'search.inOrgV2': {
		riskLevel: 'read',
		description:
			'Search in organization v2. Searches in all items, statuses, files, profiles, apps and non-private tasks in the organization. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour).',
	},
	'search.inSpace': {
		riskLevel: 'read',
		description:
			'Search in space. Searches in all items, statuses and non-private tasks in the space. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour).',
	},
	'search.inSpaceV2': {
		riskLevel: 'read',
		description:
			'Search in space v2. Searches in all items, statuses, files, profiles, apps and tasks in the space. The objects will be returned sorted descending by the time the object had any update. Rate limit: Limit A (250 calls an hour).',
	},
	'spaceMembers.acceptRequest': {
		riskLevel: 'destructive',
		description:
			'Accept space membership request. Accept a request from another user to be added to the space. It gives other people access.',
	},
	'spaceMembers.add': {
		riskLevel: 'destructive',
		description:
			'Add member to space. Adds a list of users (either through user_id or email) to the space. If the user limit is reached, status code 403 will be returned. It invites people to the space by user, profile or email, with your message. It gives other people access.',
	},
	'spaceMembers.countByType': {
		riskLevel: 'read',
		description:
			'Get count of internal of external members on space. Returns the total number of internal and external space members on the space.',
	},
	'spaceMembers.end': {
		riskLevel: 'destructive',
		description:
			'End space memberships. Ends all the users membership on the space, can also be called for members in state invited. It removes the people from the space.',
	},
	'spaceMembers.get': {
		riskLevel: 'read',
		description:
			'Get space membership. Used to get the details of an active users membership of a space.',
	},
	'spaceMembers.getV2': {
		riskLevel: 'read',
		description:
			'Get space member. Returns the membership details for the given user on the given space.',
	},
	'spaceMembers.join': {
		riskLevel: 'write',
		description: 'Join space. Joins the open space with the given id.',
	},
	'spaceMembers.list': {
		riskLevel: 'read',
		description:
			'Get members of space. Returns the active members of the given space.',
	},
	'spaceMembers.listByRole': {
		riskLevel: 'read',
		description:
			'Get space members by role. Returns the space members with the specified role.',
	},
	'spaceMembers.listV2': {
		riskLevel: 'read',
		description:
			'Get space members v2. Returns the members of the given space.',
	},
	'spaceMembers.request': {
		riskLevel: 'destructive',
		description:
			"Request space membership. Request access to a space you don't have access to. All admins of this space will get notified and can accept or ignore it. It sends a membership request to the space admins.",
	},
	'spaceMembers.update': {
		riskLevel: 'destructive',
		description:
			"Update space memberships. Updates the space memberships with another role. It changes members' roles (what they can see and do).",
	},
	'spaces.archive': {
		riskLevel: 'destructive',
		description:
			"Archive space. Archives the workspace. This hides it from navigation, but doesn't do anything other than that. It archives the space for every member (spaces.restore brings it back).",
	},
	'spaces.create': {
		riskLevel: 'write',
		description: 'Create space. Add a new space to an organization.',
	},
	'spaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete space. Deletes the space with the given id. This will also end all memberships of the space and cancel any space invites still outstanding. Podio's API has no way to restore it.",
	},
	'spaces.get': {
		riskLevel: 'read',
		description: 'Get space. Get the space with the given id.',
	},
	'spaces.getAvailableSeats': {
		riskLevel: 'read',
		description:
			'Get available seats. Returns the available seats. A null value means there is an unlimited number of available seats.',
	},
	'spaces.getByOrgAndUrlLabel': {
		riskLevel: 'read',
		description:
			'Get space by org and URL label. Returns the space in the given org with the given URL label.',
	},
	'spaces.getByUrl': {
		riskLevel: 'read',
		description:
			'Get space by URL. Returns the space and organization with the given full URL.',
	},
	'spaces.listAvailable': {
		riskLevel: 'read',
		description:
			'Get available spaces. Returns the available spaces for the given organization. This is spaces that are open and available for the user to join.',
	},
	'spaces.listByOrg': {
		riskLevel: 'read',
		description:
			'Get list of organization workspaces. Returns the workspaces in the organization that are accesible for the active user.',
	},
	'spaces.listTop': {
		riskLevel: 'read',
		description: 'Get top spaces. Returns the top spaces for the user.',
	},
	'spaces.restore': {
		riskLevel: 'write',
		description:
			"Restore space. Restores an archived workspace. This unhides it from navigation, but doesn't do anything other than that.",
	},
	'spaces.update': {
		riskLevel: 'destructive',
		description:
			'Update space. Updates the space with the given id. It changes the space (privacy, posting rights) for every member.',
	},
	'statuses.create': {
		riskLevel: 'destructive',
		description:
			'Add new status message. Creates a new status message for a user on a specific space. A status update is simply a short text message that the user wishes to share with the rest of the space. It posts where other people see it, and Podio notifies them. Rate limit: Limit A (250 calls an hour).',
	},
	'statuses.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete a status message. This is used to delete a status message. This is normally only done if the user regrets his status update. After deletion the status message will no longer be viewable by anyone. Podio's API has no way to restore it. Rate limit: Limit A (250 calls an hour).",
	},
	'statuses.get': {
		riskLevel: 'read',
		description:
			'Get status message. Retrieves a status message by its id. The id of the status message is usually gotten from the stream.',
	},
	'statuses.update': {
		riskLevel: 'write',
		description:
			'Update a status message. This will update an existing status message. This will normally only be used to correct spelling and grammatical mistakes. Rate limit: Limit A (250 calls an hour).',
	},
	'stream.filterApp': {
		riskLevel: 'read',
		description:
			'Filter app stream. Returns the stream for the given app filtered using the item filters.',
	},
	'stream.getApp': {
		riskLevel: 'read',
		description:
			'Get app stream. Returns the stream for the given app. This includes items from the app and tasks on the app.',
	},
	'stream.getAppV3': {
		riskLevel: 'read',
		description: 'Get application stream v3. Get stream for an application.',
	},
	'stream.getGlobal': {
		riskLevel: 'read',
		description:
			'Get global stream. Returns the global stream. The types of objects in the stream can be either "item", "status", "task", "action", "file" or "item_transaction".',
	},
	'stream.getGlobalV3': {
		riskLevel: 'read',
		description: 'Get global stream v3. Get global stream - version 3.',
	},
	'stream.getObject': {
		riskLevel: 'read',
		description:
			'Get stream object. Returns an object of type "item", "status" or "task" as a stream object. This is useful when a new status has been posted and should be rendered directly in the stream without reloading the entire stream.',
	},
	'stream.getObjectEventGroup': {
		riskLevel: 'read',
		description:
			'Get object event group by event_id. Return group in which event with event_id is in Extra parameter in GET: - event_types - same as in https://podio.com/podio/api/apps/api-operations/items/701.',
	},
	'stream.getObjectEventGroupByReference': {
		riskLevel: 'read',
		description:
			'Get object event group by data reference. Return the activity group for the given ref and data ref.',
	},
	'stream.getObjectV3': {
		riskLevel: 'read',
		description:
			'Get stream object v3. Get stream view of an object - version 3.',
	},
	'stream.getOrg': {
		riskLevel: 'read',
		description:
			'Get organization stream. Returns the activity stream for the given organization.',
	},
	'stream.getOrgV3': {
		riskLevel: 'read',
		description:
			'Get org stream v3. Get stream for an organization - version 3.',
	},
	'stream.getSpace': {
		riskLevel: 'read',
		description: 'Get space stream. Returns the activity stream for the space.',
	},
	'stream.getSpaceV3': {
		riskLevel: 'read',
		description: 'Get space stream v3. Get stream for a space - version 3.',
	},
	'stream.getUser': {
		riskLevel: 'read',
		description:
			'Get user stream. Returns the stream for the given user. This returns all objects the active user has access to sorted by the given user last touched the object.',
	},
	'stream.getUserV3': {
		riskLevel: 'read',
		description: 'Get user stream v3. Get stream for an user - version 3.',
	},
	'stream.listObjectEventGroups': {
		riskLevel: 'read',
		description:
			'Get object event groups. Get grouped events for the given reference. The groups are returned in descending order, with the most recent group in the top.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Get subscription by id. Returns the subscription with the given id.',
	},
	'subscriptions.getByReference': {
		riskLevel: 'read',
		description:
			'Get subscription by reference. Get the subscription for the given object.',
	},
	'subscriptions.listInactive': {
		riskLevel: 'read',
		description:
			'Get inactive subscriptions. Returns the subscriptions to spaces and apps, where the user have not been active recently.',
	},
	'subscriptions.subscribe': {
		riskLevel: 'write',
		description:
			'Subscribes the user to the given object. Based on the object type, the user will receive notifications when actions are performed on the object. See the area for more details.',
	},
	'subscriptions.unsubscribe': {
		riskLevel: 'write',
		description: 'Unsubscribe by id. Stops the subscription with the given id.',
	},
	'subscriptions.unsubscribeByReference': {
		riskLevel: 'write',
		description:
			'Unsubscribe by reference. Unsubscribe from getting notifications on actions on the given object.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Create tags. Adds additional tags to the object. If a tag with the same text is already present, the tag will be ignored. Existing tags on the object are preserved. Works with app authentication.',
	},
	'tags.listByApp': {
		riskLevel: 'read',
		description:
			'Get tags on app. Returns the tags on the given app. This includes only items. The tags are first limited ordered by their frequency of use, and then returned sorted alphabetically. Works with app authentication.',
	},
	'tags.listByOrg': {
		riskLevel: 'read',
		description:
			'Get tags on organization. Returns the tags on the given org. This includes both items and statuses on all spaces in the organization that the user is part of. The tags are first limited ordered by their frequency of use, and then returned sorted alphabetically.',
	},
	'tags.listBySpace': {
		riskLevel: 'read',
		description:
			'Get tags on space. Returns the tags on the given space. This includes both items and statuses. The tags are first limited ordered by their frequency of use, and then returned sorted alphabetically.',
	},
	'tags.listTopByApp': {
		riskLevel: 'read',
		description:
			'Get tags on app top. Returns the top tags on the app. Works with app authentication.',
	},
	'tags.remove': {
		riskLevel: 'write',
		description:
			'Remove tag. Removes a single tag from an object. Works with app authentication.',
	},
	'tags.searchApp': {
		riskLevel: 'read',
		description:
			'Get objects on app with tag. Returns the objects that are tagged with the given text on the app. The objects are returned sorted descending by the time the tag was added. Works with app authentication.',
	},
	'tags.searchOrg': {
		riskLevel: 'read',
		description:
			'Get objects on organization with tag. Returns the objects that are tagged with the given text on the organization. The objects are returned sorted descending by the time the tag was added.',
	},
	'tags.searchSpace': {
		riskLevel: 'read',
		description:
			'Get objects on space with tag. Returns the objects that are tagged with the given text on the space. The objects are returned sorted descending by the time the tag was added.',
	},
	'tags.update': {
		riskLevel: 'write',
		description:
			'Update tags. Updates the tags on the given object. Existing tags on the object will be overwritten. Use Create Tags operation to preserve existing tags. Works with app authentication.',
	},
	'tasks.assign': {
		riskLevel: 'destructive',
		description:
			'Assign task. Assigns the task to another user. This makes the user responsible for the task and its completion. Podio notifies the new responsible person.',
	},
	'tasks.complete': {
		riskLevel: 'write',
		description:
			'Complete task. Mark the given task as completed. Works with app authentication.',
	},
	'tasks.countByReference': {
		riskLevel: 'read',
		description:
			'Get task count. Returns the total open tasks for the user on the reference.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Create task. Creates a new task. It assigns the task to the people named as responsible, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users). Rate limit: Limit A (250 calls an hour).',
	},
	'tasks.createLabel': {
		riskLevel: 'write',
		description: 'Create label. Creates a new personal label for the user.',
	},
	'tasks.createWithReference': {
		riskLevel: 'destructive',
		description:
			'Create task with reference. Creates a new task with a reference to the given object. The valid types of objects are "item", "status", "app", "space" and "conversation". It assigns the task to the people named as responsible, and Podio notifies them. It can invite people by email (contact identifiers of type `mail` invite non-Podio users). Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete task. Deletes the task with the given id. Podio's API has no way to restore it. Works with app authentication.",
	},
	'tasks.deleteLabel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete label. Deletes the label with the given id. This will remove the label from all tasks. Podio's API has no way to restore it.",
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get task. Returns the task with the given id.',
	},
	'tasks.getOrgSummary': {
		riskLevel: 'read',
		description:
			'Get task summary for organization. Returns the task summary for the organization for the active user.',
	},
	'tasks.getPersonalSummary': {
		riskLevel: 'read',
		description:
			'Get task summary for personal. Returns the tasks summary for personal tasks and tasks on personal spaces and sub-orgs.',
	},
	'tasks.getReferenceSummary': {
		riskLevel: 'read',
		description:
			'Get task summary for reference. Returns the task summary for the given object.',
	},
	'tasks.getSpaceSummary': {
		riskLevel: 'read',
		description:
			'Get task summary for space. Returns the task summary for the given space for the active user.',
	},
	'tasks.getSummary': {
		riskLevel: 'read',
		description:
			'Get task summary. Returns the task summary for the active user.',
	},
	'tasks.getTotals': {
		riskLevel: 'read',
		description:
			'Get task totals v2. Get the totals for the users active tasks.',
	},
	'tasks.getTotalsByTime': {
		riskLevel: 'read',
		description:
			'Get task totals by time. Returns the total number of tasks for the given time. The valid values for time are: "overdue", "due", "today" and "all".',
	},
	'tasks.incomplete': {
		riskLevel: 'write',
		description:
			'Incomplete task. Mark the completed task as no longer being completed. Works with app authentication.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Get tasks. Returns a list of all tasks matching all given filters and grouped by the specified group. Rate limit: Limit A (250 calls an hour).',
	},
	'tasks.listByReference': {
		riskLevel: 'read',
		description:
			'Get tasks with reference. Gets a list of tasks with a reference to the given object. This will return both active and completed tasks. The reference will not be set on the individual tasks.',
	},
	'tasks.listLabels': {
		riskLevel: 'read',
		description: 'Get labels. Returns the users task labels.',
	},
	'tasks.rank': {
		riskLevel: 'write',
		description:
			'Rank task. Ranks the task in comparision to one or two other tasks.',
	},
	'tasks.removeReference': {
		riskLevel: 'destructive',
		description:
			'Remove task reference. Deletes the reference on the task. It removes the task from the object it was attached to.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Update task. Updates the task with the given attributes. Any attributes not specified will remain unchanged. It can reassign the task (`responsible`), and Podio notifies the new responsible person.',
	},
	'tasks.updateDescription': {
		riskLevel: 'write',
		description:
			'Update task description. Updates the description of the task. Works with app authentication.',
	},
	'tasks.updateDue': {
		riskLevel: 'write',
		description:
			'Update task due on. Updates the due on property on the task. Works with app authentication.',
	},
	'tasks.updateLabel': {
		riskLevel: 'write',
		description: 'Update label. Updates the label with the given id.',
	},
	'tasks.updateLabels': {
		riskLevel: 'write',
		description:
			'Update task labels. Updates the task with new labels. Works with app authentication.',
	},
	'tasks.updatePrivate': {
		riskLevel: 'write',
		description:
			'Update task private. Update the private flag on the given task. Works with app authentication.',
	},
	'tasks.updateReference': {
		riskLevel: 'write',
		description:
			'Update task reference. Attached this task to an object. If the task is already attached to an object, it will be detached from that object and reattached on the new object. Works with app authentication.',
	},
	'tasks.updateText': {
		riskLevel: 'write',
		description:
			'Update task text. Updates the text of the task. Works with app authentication.',
	},
	'users.deleteProperty': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete user property. Deletes the property for the active user with the given name. The property is specific to the auth client used. Podio's API has no way to restore it.",
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get user. Gets the active user.',
	},
	'users.getNotificationSetting': {
		riskLevel: 'read',
		description:
			"Get notification setting. Get's the setting for the given client type and notification type.",
	},
	'users.getNotificationSettings': {
		riskLevel: 'read',
		description:
			"Get notification settings. Get's the setting for the given client type.",
	},
	'users.getProfile': {
		riskLevel: 'read',
		description: 'Get profile. Returns the profile of the active user.',
	},
	'users.getProfileField': {
		riskLevel: 'read',
		description:
			'Get profile field. Returns the field of the profile for the given key from the active user. For a list of valid keys and their possible values, see the contact area.',
	},
	'users.getProperty': {
		riskLevel: 'read',
		description:
			'Get user property. Returns the value of the property for the active user with the given name. The property is specific to the auth client used.',
	},
	'users.getStatus': {
		riskLevel: 'read',
		description:
			'Get user status. Returns the current status for the user. This includes the user data, profile data and notification data.',
	},
	'users.setProperties': {
		riskLevel: 'write',
		description:
			'Set user properties. Sets the values of one or more properties for the active user. The properties are specific to the auth client used.',
	},
	'users.setProperty': {
		riskLevel: 'write',
		description:
			'Set user property. Sets the value of the property for the active user with the given name. The property is specific to the auth client used.',
	},
	'users.updateNotificationSetting': {
		riskLevel: 'write',
		description:
			'Update notification setting. Updates the setting for the given client type and notification type.',
	},
	'users.updateNotificationSettings': {
		riskLevel: 'write',
		description:
			'Update notification settings. Updates the setting for the given client type.',
	},
	'users.updateProfile': {
		riskLevel: 'write',
		description:
			'Update profile. Updates the fields of an existing profile. Fields not specified will not be updated. To delete a field set the value of the field to null.',
	},
	'users.updateProfileField': {
		riskLevel: 'write',
		description:
			'Update profile field. Updates the specific field on the user.',
	},
	'views.create': {
		riskLevel: 'write',
		description: 'Create view. Creates a new view on the given app.',
	},
	'views.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete view. Deletes the given view. Podio's API has no way to restore it.",
	},
	'views.get': {
		riskLevel: 'read',
		description:
			'Get view. Returns the definition for the given view. The view can be either a view id, a standard view or "last" for the last view used. Works with app authentication.',
	},
	'views.list': {
		riskLevel: 'read',
		description:
			'Get views. Returns the views on the given app. Works with app authentication.',
	},
	'views.makeDefault': {
		riskLevel: 'destructive',
		description:
			'Make default. Makes the view with the given id the default view for the app. The view must be of type "saved" and must be active. In addition the user most have right to update the app. It changes the default view for everyone who opens the app.',
	},
	'views.update': {
		riskLevel: 'write',
		description: 'Update view. Updates the given view.',
	},
	'views.updateLast': {
		riskLevel: 'write',
		description: 'Update last view. Updates the last view for the active user.',
	},
	'votings.create': {
		riskLevel: 'write',
		description:
			'Create voting in application. Create voting of kind specified in request body to application Return created voting representation.',
	},
	'votings.createAnswer': {
		riskLevel: 'write',
		description:
			'Create answer in Voting. Create answer in application voting.',
	},
	'votings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete voting object. Delete specified Voting. Podio's API has no way to restore it.",
	},
	'votings.deleteAnswer': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete answer in Voting. Podio's API has no way to restore it.",
	},
	'votings.get': {
		riskLevel: 'read',
		description: 'Get voting. Return one voting object.',
	},
	'votings.getItemResult': {
		riskLevel: 'read',
		description:
			'Get result of voting on an item. Also see https://podio.com/podio/api/apps/api-operations/items/739.',
	},
	'votings.list': {
		riskLevel: 'read',
		description:
			'Get app votings. Resturn application Votings in user-defined order.',
	},
	'votings.listItemResults': {
		riskLevel: 'read',
		description:
			"Get results of all application's votings on an item. Get result of voting on an item. Votings are returned are dictionary/hash which keys are voting_ids Also see https://podio.com/podio/api/apps/api-operations/items/737.",
	},
	'votings.listVoters': {
		riskLevel: 'read',
		description:
			'Get list of users with votes. Return profiles of user that has voted in specified way (by parameter value). Can specify limit and offset. Without "value" parameter users that has voted in any way will be returned.',
	},
	'votings.reorder': {
		riskLevel: 'write',
		description:
			'Change order of Votings in Application. Set voting order in scope of application.',
	},
	'votings.reorderAnswers': {
		riskLevel: 'write',
		description: 'Change order of answers presentation in possible voting.',
	},
	'votings.unvote': {
		riskLevel: 'write',
		description:
			'Unset user vote on an item in voting. Delete user vote on an item in concrete voting object.',
	},
	'votings.update': {
		riskLevel: 'write',
		description:
			'Update voting object. Update voting question with question specified in POST in Voting.',
	},
	'votings.updateAnswer': {
		riskLevel: 'write',
		description: 'Update answer in Voting. Changes text of Answer in Voting.',
	},
	'votings.updateMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Batch update votings. Update app voting with new voting's provided in body. Allows for CRUD operation in one batch. It replaces the app's whole voting list: votings left out are deleted with their votes. Podio's API has no way to restore it.",
	},
	'votings.vote': {
		riskLevel: 'write',
		description:
			'Vote on an item. Sends `rating` for a rating or fivestar voting, or `answer_id` for an answer voting.',
	},
	'widgets.clone': {
		riskLevel: 'write',
		description:
			'Clone widget. Clones the widget to a new position. The widget will be placed at the bottom of existing widgets.',
	},
	'widgets.create': {
		riskLevel: 'write',
		description:
			'Create widget. Create a new widget on the given reference. Supported references are organizations, spaces, apps and users. Not all widgets types can references all of the reference types, e.g. a widget of type "apps" can only reference a user.',
	},
	'widgets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete widget. Deletes the given widget. Podio's API has no way to restore it.",
	},
	'widgets.get': {
		riskLevel: 'read',
		description:
			'Get widget. Returns the widget with the given id. Works with app authentication.',
	},
	'widgets.list': {
		riskLevel: 'read',
		description:
			'Get widgets. Returns the widgets on the given reference for display. This includes the current data to be shown in the widgets. Rate limit: Limit A (250 calls an hour). Works with app authentication.',
	},
	'widgets.update': {
		riskLevel: 'write',
		description:
			'Update widget. Updates a widget with a new title and configuration.',
	},
	'widgets.updateOrder': {
		riskLevel: 'write',
		description:
			'Update widget order. Updates the order of the widgets on a reference. The ids of the widgets should be put in the new requested order.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof podioEndpointsNested>;
