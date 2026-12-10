// Generated from Podio's OpenAPI spec (https://developers.podio.com/doc,
// fetched 2026-12-10); podio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type PodioJsonValue =
	| null
	| boolean
	| number
	| string
	| PodioJsonValue[]
	| { [key: string]: PodioJsonValue | undefined };

export const PODIO_OPERATION_IDS = [
	'actions.get',
	'appMarket.getShare',
	'appMarket.getShareByReference',
	'appMarket.install',
	'appMarket.listCategories',
	'appMarket.listOrgsWithPrivateShares',
	'appMarket.listOwnShares',
	'appMarket.listRecommendedShares',
	'appMarket.listSharesByAuthor',
	'appMarket.listSharesByCategory',
	'appMarket.listTopShares',
	'appMarket.share',
	'appMarket.unshare',
	'appMarket.updateShare',
	'apps.activate',
	'apps.addField',
	'apps.create',
	'apps.deactivate',
	'apps.delete',
	'apps.deleteField',
	'apps.get',
	'apps.getByLabels',
	'apps.getByUrlLabel',
	'apps.getDependencies',
	'apps.getField',
	'apps.getInverseDependencies',
	'apps.getSpaceDependencies',
	'apps.install',
	'apps.list',
	'apps.listBySpace',
	'apps.listFeatures',
	'apps.listTop',
	'apps.listTopForOrg',
	'apps.searchIcons',
	'apps.update',
	'apps.updateDescription',
	'apps.updateField',
	'apps.updateOrder',
	'apps.updateUsage',
	'apps.updateV2',
	'batches.get',
	'batches.list',
	'batches.listRunning',
	'calendar.filterApp',
	'calendar.getApp',
	'calendar.getAppIcal',
	'calendar.getExport',
	'calendar.getExportByReference',
	'calendar.getGlobal',
	'calendar.getGlobalIcal',
	'calendar.getItemFieldIcal',
	'calendar.getLinkedAccount',
	'calendar.getPersonalSummary',
	'calendar.getSpace',
	'calendar.getSpaceIcal',
	'calendar.getSpaceSummary',
	'calendar.getSummary',
	'calendar.getTaskIcal',
	'calendar.listExports',
	'calendar.listExportsByReference',
	'calendar.moveExternalEvent',
	'calendar.updateEvent',
	'calendar.updateExternalEventDuration',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'comments.listRevisions',
	'comments.update',
	'contacts.createSpaceContact',
	'contacts.delete',
	'contacts.get',
	'contacts.getLinkedAccountContact',
	'contacts.getSpaceTotals',
	'contacts.getTotals',
	'contacts.getTotalsV3',
	'contacts.getUser',
	'contacts.getUserField',
	'contacts.getVcard',
	'contacts.list',
	'contacts.listByApp',
	'contacts.listByOrg',
	'contacts.listBySpace',
	'contacts.listLinkedAccountContacts',
	'contacts.listSkills',
	'contacts.update',
	'contacts.updateField',
	'conversations.addParticipants',
	'conversations.addParticipantsV2',
	'conversations.countFlagged',
	'conversations.create',
	'conversations.createOnObject',
	'conversations.createV2',
	'conversations.get',
	'conversations.getDirect',
	'conversations.getEvent',
	'conversations.leave',
	'conversations.list',
	'conversations.listEvents',
	'conversations.listFlagged',
	'conversations.listOnObject',
	'conversations.markAllRead',
	'conversations.markRead',
	'conversations.markUnread',
	'conversations.reply',
	'conversations.replyV2',
	'conversations.search',
	'conversations.star',
	'conversations.unstar',
	'devices.installApp',
	'email.exportContactForReference',
	'email.exportGlobalContact',
	'email.getAppConfig',
	'email.getContactForReference',
	'email.getContactForReferenceVcard',
	'email.getGlobalContact',
	'email.getGlobalContactVcard',
	'email.getGroups',
	'email.updateAppConfig',
	'email.updateGroups',
	'embeds.create',
	'files.attach',
	'files.copy',
	'files.delete',
	'files.download',
	'files.get',
	'files.list',
	'files.listByApp',
	'files.listBySpace',
	'files.listLatestBySpace',
	'files.listLinkedAccount',
	'files.replace',
	'files.update',
	'files.upload',
	'files.uploadLinkedAccount',
	'flows.create',
	'flows.delete',
	'flows.get',
	'flows.getContext',
	'flows.list',
	'flows.listAttributes',
	'flows.listEffectAttributes',
	'flows.update',
	'forms.activate',
	'forms.create',
	'forms.deactivate',
	'forms.delete',
	'forms.get',
	'forms.list',
	'forms.update',
	'friends.remove',
	'grants.count',
	'grants.create',
	'grants.getOwn',
	'grants.list',
	'grants.listOwnOnOrg',
	'grants.listToUserOnSpace',
	'grants.remove',
	'grants.removeAll',
	'grants.update',
	'hooks.create',
	'hooks.delete',
	'hooks.list',
	'hooks.requestVerification',
	'hooks.validateVerification',
	'importer.getInfo',
	'importer.importItems',
	'importer.importSpaceContacts',
	'importer.preview',
	'integrations.create',
	'integrations.delete',
	'integrations.get',
	'integrations.listFields',
	'integrations.update',
	'integrations.updateMapping',
	'items.calculate',
	'items.clone',
	'items.count',
	'items.create',
	'items.delete',
	'items.deleteMany',
	'items.deleteReference',
	'items.export',
	'items.exportXlsx',
	'items.filter',
	'items.filterByView',
	'items.findReferenceable',
	'items.get',
	'items.getAppValues',
	'items.getByAppItemId',
	'items.getByExternalId',
	'items.getClone',
	'items.getFieldRange',
	'items.getFieldValues',
	'items.getFieldValuesV2',
	'items.getMeetingUrl',
	'items.getRecalcStatus',
	'items.getReferencePreview',
	'items.getRevision',
	'items.getRevisionDiff',
	'items.getTopFieldValues',
	'items.getValues',
	'items.getValuesV2',
	'items.listReferences',
	'items.listReferencesByField',
	'items.listRevisions',
	'items.rearrange',
	'items.revertRevision',
	'items.revertToRevision',
	'items.setParticipation',
	'items.update',
	'items.updateFieldValues',
	'items.updateValues',
	'layouts.delete',
	'layouts.get',
	'layouts.getDefault',
	'layouts.getItemBadge',
	'layouts.update',
	'linkedAccounts.list',
	'notifications.countNew',
	'notifications.get',
	'notifications.getSettings',
	'notifications.list',
	'notifications.markAllViewed',
	'notifications.markUnviewed',
	'notifications.markUnviewedByReference',
	'notifications.markViewed',
	'notifications.markViewedByReference',
	'notifications.star',
	'notifications.unstar',
	'notifications.updateSettings',
	'oauth.getScope',
	'orgs.create',
	'orgs.createAppStoreProfile',
	'orgs.deleteAppStoreProfile',
	'orgs.deleteMemberRole',
	'orgs.endMembership',
	'orgs.get',
	'orgs.getAppStoreProfile',
	'orgs.getByUrl',
	'orgs.getLoginReport',
	'orgs.getMember',
	'orgs.getSpaceByUrl',
	'orgs.list',
	'orgs.listAdminOrgsByEmail',
	'orgs.listAdmins',
	'orgs.listAllSpaces',
	'orgs.listMemberSpaceMemberships',
	'orgs.listMembers',
	'orgs.listShared',
	'orgs.listSpaces',
	'orgs.searchMembers',
	'orgs.update',
	'orgs.updateAppStoreProfile',
	'questions.answer',
	'questions.create',
	'questions.listAnswers',
	'ratings.add',
	'ratings.get',
	'ratings.getLikeCount',
	'ratings.getOwn',
	'ratings.list',
	'ratings.listAll',
	'ratings.listLikedBy',
	'ratings.remove',
	'recurrences.delete',
	'recurrences.get',
	'recurrences.set',
	'references.countAccessibleBy',
	'references.get',
	'references.listAccessibleBy',
	'references.resolveUrl',
	'references.search',
	'reminders.delete',
	'reminders.get',
	'reminders.set',
	'reminders.snooze',
	'search.byAppInSpace',
	'search.global',
	'search.globalV2',
	'search.inApp',
	'search.inAppV2',
	'search.inOrg',
	'search.inOrgV2',
	'search.inSpace',
	'search.inSpaceV2',
	'spaceMembers.acceptRequest',
	'spaceMembers.add',
	'spaceMembers.countByType',
	'spaceMembers.end',
	'spaceMembers.get',
	'spaceMembers.getV2',
	'spaceMembers.join',
	'spaceMembers.list',
	'spaceMembers.listByRole',
	'spaceMembers.listV2',
	'spaceMembers.request',
	'spaceMembers.update',
	'spaces.archive',
	'spaces.create',
	'spaces.delete',
	'spaces.get',
	'spaces.getAvailableSeats',
	'spaces.getByOrgAndUrlLabel',
	'spaces.getByUrl',
	'spaces.listAvailable',
	'spaces.listByOrg',
	'spaces.listTop',
	'spaces.restore',
	'spaces.update',
	'statuses.create',
	'statuses.delete',
	'statuses.get',
	'statuses.update',
	'stream.filterApp',
	'stream.getApp',
	'stream.getAppV3',
	'stream.getGlobal',
	'stream.getGlobalV3',
	'stream.getObject',
	'stream.getObjectEventGroup',
	'stream.getObjectEventGroupByReference',
	'stream.getObjectV3',
	'stream.getOrg',
	'stream.getOrgV3',
	'stream.getSpace',
	'stream.getSpaceV3',
	'stream.getUser',
	'stream.getUserV3',
	'stream.listObjectEventGroups',
	'subscriptions.get',
	'subscriptions.getByReference',
	'subscriptions.listInactive',
	'subscriptions.subscribe',
	'subscriptions.unsubscribe',
	'subscriptions.unsubscribeByReference',
	'tags.create',
	'tags.listByApp',
	'tags.listByOrg',
	'tags.listBySpace',
	'tags.listTopByApp',
	'tags.remove',
	'tags.searchApp',
	'tags.searchOrg',
	'tags.searchSpace',
	'tags.update',
	'tasks.assign',
	'tasks.complete',
	'tasks.countByReference',
	'tasks.create',
	'tasks.createLabel',
	'tasks.createWithReference',
	'tasks.delete',
	'tasks.deleteLabel',
	'tasks.get',
	'tasks.getOrgSummary',
	'tasks.getPersonalSummary',
	'tasks.getReferenceSummary',
	'tasks.getSpaceSummary',
	'tasks.getSummary',
	'tasks.getTotals',
	'tasks.getTotalsByTime',
	'tasks.incomplete',
	'tasks.list',
	'tasks.listByReference',
	'tasks.listLabels',
	'tasks.rank',
	'tasks.removeReference',
	'tasks.update',
	'tasks.updateDescription',
	'tasks.updateDue',
	'tasks.updateLabel',
	'tasks.updateLabels',
	'tasks.updatePrivate',
	'tasks.updateReference',
	'tasks.updateText',
	'users.deleteProperty',
	'users.get',
	'users.getNotificationSetting',
	'users.getNotificationSettings',
	'users.getProfile',
	'users.getProfileField',
	'users.getProperty',
	'users.getStatus',
	'users.setProperties',
	'users.setProperty',
	'users.updateNotificationSetting',
	'users.updateNotificationSettings',
	'users.updateProfile',
	'users.updateProfileField',
	'views.create',
	'views.delete',
	'views.get',
	'views.list',
	'views.makeDefault',
	'views.update',
	'views.updateLast',
	'votings.create',
	'votings.createAnswer',
	'votings.delete',
	'votings.deleteAnswer',
	'votings.get',
	'votings.getItemResult',
	'votings.list',
	'votings.listItemResults',
	'votings.listVoters',
	'votings.reorder',
	'votings.reorderAnswers',
	'votings.unvote',
	'votings.update',
	'votings.updateAnswer',
	'votings.updateMany',
	'votings.vote',
	'widgets.clone',
	'widgets.create',
	'widgets.delete',
	'widgets.get',
	'widgets.list',
	'widgets.update',
	'widgets.updateOrder',
] as const;

export type PodioOperationId = (typeof PODIO_OPERATION_IDS)[number];

export type PodioOperationInputs = {
	'actions.get': {
		action_id: number;
	};
	'appMarket.getShare': {
		share_id: number;
	};
	'appMarket.getShareByReference': {
		ref_type: string;
		ref_id: number;
	};
	'appMarket.install': {
		share_id: number;
		/** The id of the space the shared app should be installed to */
		space_id?: number;
		/** The list of ids of the dependent shares that should also be installed. If not specified, all dependencies will be installed */
		dependencies?: Array<number>;
	};
	'appMarket.listCategories': {
		/** If true, returns only categories that are used by shares in the active users language. If false, all categories are returned. */
		only_used?: boolean;
	};
	'appMarket.listOrgsWithPrivateShares': Record<string, never>;
	'appMarket.listOwnShares': {
		/** The type of shares to return, either "app" or "pack", leave out for all shares */
		type: 'app' | 'pack';
		/** The maximum number of results to return */
		limit?: number;
		/** The offset into the returned results */
		offset?: number;
	};
	'appMarket.listRecommendedShares': {
		type: string;
		area: string;
	};
	'appMarket.listSharesByAuthor': {
		/** The type of shares to return, either "app" or "pack", leave out for all shares */
		type: 'app' | 'pack';
		user_id: number;
		/** The maximum number of results to return */
		limit?: number;
		/** The offset into the returned results */
		offset?: number;
		/** The sorting of the shares, either "install", "rating", "popularity", "recommended", "shared_on", or "name". */
		sort?: 'install' | 'rating' | 'popularity' | 'recommended' | 'shared_on';
	};
	'appMarket.listSharesByCategory': {
		/** The type of shares to return, either "app" or "pack", leave out for all shares */
		type: 'app' | 'pack';
		category_id: number;
		/** The maximum number of results to return */
		limit?: number;
		/** The offset into the returned results */
		offset?: number;
		/** The sorting of the shares, either "install", "rating", "popularity", "recommended", "shared_on", or "name". */
		sort?: 'install' | 'rating' | 'popularity' | 'recommended' | 'shared_on';
	};
	'appMarket.listTopShares': {
		/** The type of shares to return, either "app" or "pack", leave out for all shares */
		type: 'app' | 'pack';
		/** The maximum number of results to return */
		limit?: number;
		/** The offset into the returned results */
		offset?: number;
	};
	'appMarket.share': {
		/** The scope the app should be shared with, either "public" or "private", defaults to "public" */
		scope?: 'public' | 'private';
		/** The type of object to share, either "app" or "space" */
		ref_type?: 'app' | 'space';
		/** The id of the object to be shared */
		ref_id?: number;
		/** The name of the share (only valid for sharing of space) */
		name?: string;
		/** The abstract of the app */
		abstract?: string;
		/** The description of the app */
		description?: string;
		/** The language the app is written in */
		language?: string;
		/** The ids of the categories the app should be placed in */
		category_ids?: Array<number>;
		/** The file ids to use as screenshots for the app */
		file_ids?: Array<number>;
		/** The youtube id of a introduction video, if any */
		video?: string;
		/** The list of features to enable */
		features?: Array<string>;
		/** The ids of the child shares that this share should include */
		children?: Array<number>;
	};
	'appMarket.unshare': {
		share_id: number;
	};
	'appMarket.updateShare': {
		share_id: number;
		/** The name of the share, only valid if the share is a space */
		name?: string;
		/** The abstract of the share */
		abstract?: string;
		/** The description of the share */
		description?: string;
		/** The language the share is written in */
		language?: string;
		/** The ids of the categories the share should be placed in */
		category_ids?: Array<number>;
		/** The file ids to use as screenshots for the share */
		file_ids?: Array<number>;
		/** The youtube id of a introduction video, if any */
		video?: string;
	};
	'apps.activate': {
		app_id: number;
	};
	'apps.addField': {
		app_id: number;
		/** The type of the field (see area for more information) */
		type?: string;
		/** The configuration of the field */
		config?: {
			/** The label of the field, which is what the users will see */
			label?: string;
			/** The description of the field, shown to the user when inserting and editing */
			description?: string;
			/** An integer indicating the order of the field compared to other fields. If delta is set to 0, "Always hidden" setting would not be visible */
			delta?: number;
			/** The settings of the field which depends on the type of the field (see area for more information) */
			settings?: PodioJsonValue;
			/** The mapping of the field, one of "meeting_time", "meeting_participants", "meeting_agenda" and "meeting_location" */
			mapping?:
				| 'meeting_time'
				| 'meeting_participants'
				| 'meeting_agenda'
				| 'meeting_location';
			/** True if the field is required when creating and editing items, false otherwise */
			required?: boolean;
		};
	};
	'apps.create': {
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The id of the space on which the app is placed */
		space_id?: number;
		/** The current configuration of the app */
		config?: {
			/** The type of the app, either "standard", "meeting" or "contact" */
			type?: 'standard' | 'meeting' | 'contact';
			/** The name of the app */
			name?: string;
			/** The name of each item in an app */
			item_name?: string;
			/** The description of the app */
			description?: string;
			/** Description of how the app should be used */
			usage?: string;
			/** The external id of the app. This can be used to store an id from an external system on the app */
			external_id?: string;
			/** The name of the icon used to represent the app */
			icon?: string;
			/** True if other members are allowed to edit items from the app, false otherwise */
			allow_edit?: boolean;
			/** The default view of the app items on the app main page (see area for more information) */
			default_view?: string;
			/** True if attachment of files to an item is allowed, false otherwise */
			allow_attachments?: boolean;
			/** True if members can make comments on an item, false otherwise */
			allow_comments?: boolean;
			/** True if item creates should not be posted to the stream, false otherwise */
			silent_creates?: boolean;
			/** True if item edits should not be posted to the stream, false otherwise */
			silent_edits?: boolean;
			/** True if fivestar rating is enabled on an item, false otherwise */
			fivestar?: boolean;
			/** If fivestar rating is enabled, this is the label that will be presented to the users */
			fivestar_label?: string;
			/** True if an item can be approved, false otherwise */
			approved?: boolean;
			/** True if an item can have a thumbs up or thumbs down, false otherwise */
			thumbs?: boolean;
			/** If thumbs ratings are enabled, this is the label that will be presented to the users */
			thumbs_label?: string;
			/** True if RSVP is enabled, false otherwise */
			rsvp?: boolean;
			/** If RSVP is enabled, this is the label that will be presented to the users */
			rsvp_label?: string;
			/** True if yes/no rating is enabled, false otherwise */
			yesno?: boolean;
			/** If yes/no is enabled, this is the label that will be presented to the users */
			yesno_label?: string;
			/** The list of tasks to be automatically created when an item is created */
			tasks?: Array<{
				/** The text for the task */
				text?: string;
				/** The users who should be responsible for the task */
				responsible?: Array<number>;
			}>;
		};
		fields?: Array<{
			/** The type of the field (see area for more information) */
			type?: string;
			/** The configuration of the field */
			config?: {
				/** The label of the field, which is what the users will see */
				label?: string;
				/** The description of the field, shown to the user when inserting and editing */
				description?: string;
				/** An integer indicating the order of the field compared to other fields. If delta is set to 0, "Always hidden" setting would not be visible */
				delta?: number;
				/** The settings of the field which depends on the type of the field (see area for more information) */
				settings?: PodioJsonValue;
				/** The mapping of the field, see available mappings above */
				mapping?: PodioJsonValue;
				/** True if the field is required when creating and editing items, false otherwise */
				required?: boolean;
			};
		}>;
	};
	'apps.deactivate': {
		app_id: number;
	};
	'apps.delete': {
		app_id: number;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
	};
	'apps.deleteField': {
		app_id: number;
		field_id: number;
		/** True if the values for the fields should be deleted, false otherwise */
		delete_values?: boolean;
	};
	'apps.get': {
		app_id: number;
	};
	'apps.getByLabels': {
		org_label: string;
		space_label: string;
		app_label: string;
	};
	'apps.getByUrlLabel': {
		space_id: number;
		url_label: string;
	};
	'apps.getDependencies': {
		app_id: number;
	};
	'apps.getField': {
		app_id: number;
		field_or_external_id: number | string;
	};
	'apps.getInverseDependencies': {
		app_id: number;
	};
	'apps.getSpaceDependencies': {
		space_id: number;
	};
	'apps.install': {
		app_id: number;
		/** The features that should be installed with the app. Options are: filters widgetsintegrationformsitemsflowsvotingsIf the value is not given all but the "items" feature will be selected. */
		features?: string;
		/** The id of the space where the app should be installed. */
		space_id?: number;
	};
	'apps.list': {
		/** The comma separated list of app_ids to exclude from the returned list. */
		exclude_app_ids?: string;
		/** True if apps from demo workspace should be excluded, false otherwise */
		exclude_demo?: boolean;
		/** The maximum number of apps to return */
		limit?: number;
		/** The order to return the apps in.: score: Order by the score of the app for the active user name. Order by the name of the app */
		order?: string;
		/** ID of the Organization to filter apps by. Returns only apps the user can reference in that Organization. */
		referenceable_in_org?: string;
		/** The right the user must have on the returned apps. */
		right?: string;
		/** The id of the space we prefer the apps to come from. This will usually be the users current workspace. */
		target_space_id?: number;
		/** Any search term that should either match the name of the app, the name of items in the app or the name of the workspace the app is in. */
		text?: string;
	};
	'apps.listBySpace': {
		space_id: number;
		/** True if inactive apps should be included, false otherwise. */
		include_inactive?: boolean;
	};
	'apps.listFeatures': {
		/** A comma-separated list of app ids from which the features should be extracted */
		app_ids?: string;
		/** True if features from the containing space should be included, false otherwise */
		include_space?: boolean;
	};
	'apps.listTop': {
		/** True if apps from demo workspace should be excluded, false otherwise */
		exclude_demo?: boolean;
		/** The maximum number of apps to return */
		limit?: number;
	};
	'apps.listTopForOrg': {
		org_id: number;
	};
	'apps.searchIcons': {
		/** Any search term to match. */
		query?: string;
	};
	'apps.update': {
		app_id: number;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The new configuration of the app if any */
		config?: {
			/** The type of the app, either "standard" or "meeting" */
			type?: 'standard' | 'meeting';
			/** The name of the app */
			name?: string;
			/** The name of each item in an app */
			item_name?: string;
			/** The description of the app */
			description?: string;
			/** The usage information of the app */
			usage?: string;
			/** The external id of the app. This can be used to store an id from an external system on the app */
			external_id?: string;
			/** The name of the icon used to represent the app */
			icon?: string;
			/** True if other members are allowed to edit items from the app, false otherwise */
			allow_edit?: boolean;
			/** The default view of the app items on the app main page (see area for more information) */
			default_view?: string;
			/** True if attachment of files to an item is allowed, false otherwise */
			allow_attachments?: boolean;
			/** True if members can make comments on an item, false otherwise */
			allow_comments?: boolean;
			/** True if item creates should not be posted to the stream, false otherwise */
			silent_creates?: boolean;
			/** True if item edits should not be posted to the stream, false otherwise */
			silent_edits?: boolean;
			/** True if fivestar rating is enabled on an item, false otherwise */
			fivestar?: boolean;
			/** If fivestar rating is enabled, this is the label that will be presented to the users */
			fivestar_label?: string;
			/** True if an item can be approved, false otherwise */
			approved?: boolean;
			/** True if an item can have a thumbs up or thumbs down, false otherwise */
			thumbs?: boolean;
			/** If thumbs ratings are enabled, this is the label that will be presented to the users */
			thumbs_label?: string;
			/** True if RSVP is enabled, false otherwise */
			rsvp?: boolean;
			/** If RSVP is enabled, this is the label that will be presented to the users */
			rsvp_label?: string;
			/** True if yes/no rating is enabled, false otherwise */
			yesno?: boolean;
			/** If yes/no is enabled, this is the label that will be presented to the users */
			yesno_label?: string;
			/** The list of tasks to be automatically created when an item is created */
			tasks?: Array<{
				/** The text for the task */
				text?: string;
				/** The users who should be responsible for the task */
				responsible?: Array<number>;
			}>;
		};
		fields?: Array<{
			/** The id of the field for existing fields, not included for new fields */
			field_id?: number;
			/** The type of the field (see area for more information), only valid for new fields */
			type?: string;
			/** The configuration of the field */
			config?: {
				/** The label of the field, which is what the users will see */
				label?: string;
				/** The description of the field, shown to the user when inserting and editing */
				description?: string;
				/** An integer indicating the order of the field compared to other fields */
				delta?: number;
				/** The settings of the field which depends on the type of the field (see area for more information) */
				settings?: PodioJsonValue;
				/** The mapping of the field, one of "meeting_time", "meeting_participants", "meeting_agenda" and "meeting_location" */
				mapping?:
					| 'meeting_time'
					| 'meeting_participants'
					| 'meeting_agenda'
					| 'meeting_location';
				/** True if the field is required when creating and editing items, false otherwise */
				required?: boolean;
			};
		}>;
		/** The fields that should be deleted in this update */
		fields_to_delete?: Array<{
			/** The id of the field to be deleted */
			field_id?: number;
			/** True if the values for the field should be deleted, false otherwise */
			delete_values?: boolean;
		}>;
	};
	'apps.updateDescription': {
		app_id: number;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The updated description */
		description?: string;
	};
	'apps.updateField': {
		app_id: number;
		field_id: number;
		/** The label of the field, which is what the users will see */
		label?: string;
		/** The description of the field, shown to the user when inserting and editing */
		description?: string;
		/** An integer indicating the order of the field compared to other fields. If delta is set to 0, "Always hidden" setting would not be visible */
		delta?: number;
		/** The settings of the field which depends on the type of the field (see area for more information) */
		settings?: PodioJsonValue;
		/** The mapping of the field, one of "meeting_time", "meeting_participants", "meeting_agenda" and "meeting_location" */
		mapping?:
			| 'meeting_time'
			| 'meeting_participants'
			| 'meeting_agenda'
			| 'meeting_location';
		/** True if the field is required when creating and editing items, false otherwise */
		required?: boolean;
		/** True if hidden in create/view/edit mode, False by default */
		hidden_create_view_edit?: boolean;
	};
	'apps.updateOrder': {
		space_id: number;
		/** The app ids in the new order. */
		body: Array<number>;
	};
	'apps.updateUsage': {
		app_id: number;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The usage instructions for the app */
		usage?: string;
	};
	'apps.updateV2': {
		app_id: number;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The new configuration of the app if any */
		config?: {
			/** The type of the app, either "standard" or "meeting" */
			type?: 'standard' | 'meeting';
			/** The name of the app */
			name?: string;
			/** The name of each item in an app */
			item_name?: string;
			/** The description of the app */
			description?: string;
			/** The usage information of the app */
			usage?: string;
			/** The external id of the app. This can be used to store an id from an external system on the app */
			external_id?: string;
			/** The name of the icon used to represent the app */
			icon?: string;
			/** True if other members are allowed to edit items from the app, false otherwise */
			allow_edit?: boolean;
			/** The default view of the app items on the app main page (see area for more information) */
			default_view?: string;
			/** True if attachment of files to an item is allowed, false otherwise */
			allow_attachments?: boolean;
			/** True if members can make comments on an item, false otherwise */
			allow_comments?: boolean;
			/** True if item creates should not be posted to the stream, false otherwise */
			silent_creates?: boolean;
			/** True if item edits should not be posted to the stream, false otherwise */
			silent_edits?: boolean;
			/** True if fivestar rating is enabled on an item, false otherwise */
			fivestar?: boolean;
			/** If fivestar rating is enabled, this is the label that will be presented to the users */
			fivestar_label?: string;
			/** True if an item can be approved, false otherwise */
			approved?: boolean;
			/** True if an item can have a thumbs up or thumbs down, false otherwise */
			thumbs?: boolean;
			/** If thumbs ratings are enabled, this is the label that will be presented to the users */
			thumbs_label?: string;
			/** True if RSVP is enabled, false otherwise */
			rsvp?: boolean;
			/** If RSVP is enabled, this is the label that will be presented to the users */
			rsvp_label?: string;
			/** True if yes/no rating is enabled, false otherwise */
			yesno?: boolean;
			/** If yes/no is enabled, this is the label that will be presented to the users */
			yesno_label?: string;
			/** The list of tasks to be automatically created when an item is created */
			tasks?: Array<{
				/** The text for the task */
				text?: string;
				/** The users who should be responsible for the task */
				responsible?: Array<number>;
			}>;
		};
		fields?: Array<{
			/** The id of the field for existing fields, not included for new fields */
			field_id?: number;
			/** The type of the field (see area for more information), only valid for new fields */
			type?: string;
			/** The configuration of the field */
			config?: {
				/** The label of the field, which is what the users will see */
				label?: string;
				/** The description of the field, shown to the user when inserting and editing */
				description?: string;
				/** An integer indicating the order of the field compared to other fields */
				delta?: number;
				/** The settings of the field which depends on the type of the field (see area for more information) */
				settings?: PodioJsonValue;
				/** The mapping of the field, one of "meeting_time", "meeting_participants", "meeting_agenda" and "meeting_location" */
				mapping?:
					| 'meeting_time'
					| 'meeting_participants'
					| 'meeting_agenda'
					| 'meeting_location';
				/** True if the field is required when creating and editing items, false otherwise */
				required?: boolean;
			};
		}>;
		/** The fields that should be deleted in this update */
		fields_to_delete?: Array<{
			/** The id of the field to be deleted */
			field_id?: number;
			/** True if the values for the field should be deleted, false otherwise */
			delete_values?: boolean;
		}>;
	};
	'batches.get': {
		batch_id: number;
	};
	'batches.list': Record<string, never>;
	'batches.listRunning': {
		ref_type: string;
		ref_id: number;
		plugin: string;
	};
	'calendar.filterApp': {
		app_id: number;
		/** The date to get events from */
		date_from?: string;
		/** The date to get events to */
		date_to?: string;
		/** The minimum priority of the events to include */
		priority?: number;
		/** True if tasks should be included, false otherwise */
		tasks?: boolean;
		/** The id of a view or name of a standard view. "default" can be used for the default view and 0 can be used for the last used view */
		view_id?: number;
		/** The filters to apply, see the View area for all the options */
		filters?: PodioJsonValue;
	};
	'calendar.getApp': {
		app_id: number;
		/** The date to return events from */
		date_from?: string;
		/** The date to search to */
		date_to?: string;
		/** The minimum priority for the events to return */
		priority?: number;
		/** True if tasks should be included in the calendar, false otherwise */
		tasks?: boolean;
	};
	'calendar.getAppIcal': {
		app_id: number;
		user_id: number;
		/** This path-parameter refers to the user's calendar_code and can be retrieved from the response of 'Get user status' API. */
		token: string;
		/** True if tasks should be included in the calendar, false otherwise */
		tasks?: boolean;
	};
	'calendar.getExport': {
		linked_account_id: number;
	};
	'calendar.getExportByReference': {
		linked_account_id: number;
		ref_type: string;
		ref_id: number;
	};
	'calendar.getGlobal': {
		/** The date to return events from */
		date_from?: string;
		/** The date to search to */
		date_to?: string;
		/** The minimum priority for the events to return */
		priority?: number;
		/** True if tasks should be included in the calendar, false otherwise */
		tasks?: boolean;
	};
	'calendar.getGlobalIcal': {
		user_id: number;
		/** This path-parameter refers to the user's calendar_code and can be retrieved from the response of 'Get user status' API. */
		token: string;
		/** True if tasks should be included in the calendar, false otherwise */
		tasks?: boolean;
	};
	'calendar.getItemFieldIcal': {
		item_id: number;
		field_id: number;
	};
	'calendar.getLinkedAccount': {
		linked_account_id: number;
		/** The date to return events from */
		date_from?: string;
		/** The date to search to */
		date_to?: string;
	};
	'calendar.getPersonalSummary': {
		/** The maximum number of events to return in each group */
		limit?: number;
		/** The minimum priority for the events to return */
		priority?: number;
	};
	'calendar.getSpace': {
		space_id: number;
		/** The date to return events from */
		date_from?: string;
		/** The date to search to */
		date_to?: string;
		/** The minimum priority for the events to return */
		priority?: number;
		/** True if tasks should be included in the calendar, false otherwise */
		tasks?: boolean;
	};
	'calendar.getSpaceIcal': {
		space_id: number;
		user_id: number;
		/** This path-parameter refers to the user's calendar_code and can be retrieved from the response of 'Get user status' API. */
		token: string;
		/** True if tasks should be included in the calendar, false otherwise */
		tasks?: boolean;
	};
	'calendar.getSpaceSummary': {
		space_id: number;
		/** The maximum number of events to return in each group */
		limit?: number;
		/** The minimum priority for the events to return */
		priority?: number;
	};
	'calendar.getSummary': {
		/** The maximum number of events to return in each group */
		limit?: number;
		/** The minimum priority for the events to return */
		priority?: number;
	};
	'calendar.getTaskIcal': {
		task_id: number;
	};
	'calendar.listExports': Record<string, never>;
	'calendar.listExportsByReference': {
		ref_type: string;
		ref_id: number;
	};
	'calendar.moveExternalEvent': {
		linked_account_id: number;
		uid: string;
		/** Int */
		day_delta?: number;
		/** Int */
		minute_delta?: number;
		/** True/False */
		all_day?: boolean;
	};
	'calendar.updateEvent': {
		uid: string;
		/** The new date for the start */
		start_date?: string;
		/** The new time for the start, if not an all-day event */
		start_time?: string;
		/** The new date for the end, if any */
		end_date?: string;
		/** The new time for the end, if not an all-day event */
		end_time?: string;
	};
	'calendar.updateExternalEventDuration': {
		linked_account_id: number;
		uid: string;
		/** Int */
		day_delta?: number;
		/** Int */
		minute_delta?: number;
	};
	'comments.create': {
		type: string;
		id: number;
		/** True if any mentioned user should be automatically invited to the workspace if the user does not have access to the object and access cannot be granted to the object. */
		alert_invite?: boolean;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The comment to be made */
		value?: PodioJsonValue;
		/** The external id of the comment, if any */
		external_id?: string;
		/** Temporary files that have been uploaded and should be attached to this comment */
		file_ids?: Array<number>;
		/** [OPTIONAL] The id of an embedded link that has been created with the Add an mebed operation in the Embed area */
		embed_id?: number;
		/** The url to be attached */
		embed_url?: string;
	};
	'comments.delete': {
		comment_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
	};
	'comments.get': {
		comment_id: number;
	};
	'comments.list': {
		type: string;
		id: number;
		/** The maximum number of comments to return */
		limit?: number;
		/** The offset into the comments */
		offset?: number;
	};
	'comments.listRevisions': {
		comment_id: number;
	};
	'comments.update': {
		comment_id: number;
		/** The updated comment */
		value?: PodioJsonValue;
		/** The external id of the comment, if any */
		external_id?: string;
		/** Temporary files that have been uploaded and should be attached to this comment */
		file_ids?: Array<number>;
		/** The id of an embedded link that has been created with the Add an mebed operation in the Embed area (if omitted any existing link will be removed) */
		embed_id?: number;
		/** The url to be attached */
		embed_url?: string;
	};
	'contacts.createSpaceContact': {
		space_id: number;
		/** An optional external id for the contact */
		external_id?: string;
		/** The full name. */
		name?: string;
		/** The file id of the avatar. */
		avatar?: number;
		/** The birthdate, as YYYY-MM-DD. */
		birthdate?: string;
		/** The organization or company the person is associated with. */
		organization?: string;
		/** The department of the organization. */
		department?: string;
		/** The Skype username. */
		skype?: string;
		/** Short text about the person. */
		about?: string;
		/** The address where the person lives or works (one or a list). */
		address?: string | Array<string>;
		/** The zip code of the address. */
		zip?: string;
		/** The city. */
		city?: string;
		/** The state, only in some countries. */
		state?: string;
		/** The country. */
		country?: string;
		/** The location of the person (one or a list). */
		location?: string | Array<string>;
		/** Email address (one or a list). */
		mail?: string | Array<string>;
		/** Phone number (one or a list). */
		phone?: string | Array<string>;
		/** The person's title, usually the work title (one or a list). */
		title?: string | Array<string>;
		/** The full URL of the LinkedIn profile. */
		linkedin?: string;
		/** The Twitter profile name. */
		twitter?: string;
		/** The homepage of the person or the company (one or a list). */
		url?: string | Array<string>;
		/** A skill (one or a list). */
		skill?: string | Array<string>;
	};
	'contacts.delete': {
		/** Comma-separated ids. */
		profile_ids: string;
	};
	'contacts.get': {
		/** Comma-separated ids. */
		profile_ids: string;
		/** If set the role and removable property will be set in the context of the given space. */
		space_id?: number;
	};
	'contacts.getLinkedAccountContact': {
		linked_account_id: number;
		/** The external id of the contact from the provider */
		external_contact_id?: number;
	};
	'contacts.getSpaceTotals': {
		space_id: number;
	};
	'contacts.getTotals': {
		/** True to exclude self, False to include self. */
		exclude_self?: boolean;
	};
	'contacts.getTotalsV3': Record<string, never>;
	'contacts.getUser': {
		user_id: number;
	};
	'contacts.getUserField': {
		user_id: number;
		key: string;
	};
	'contacts.getVcard': {
		profile_id: number;
	};
	'contacts.list': {
		/** A value for the required field. For text fields partial matches will be returned. */
		'{field}'?: string;
		/** The types of contacts to return, can be either "user" or "space". Separate by comma to get multiple types, or leave blank for all contacts. */
		contact_type?: 'user' | 'space';
		/** True to exclude self, False to include self. */
		exclude_self?: boolean;
		/** The external id of the contact */
		external_id?: string;
		/** The maximum number of contacts that should be returned */
		limit?: number;
		/** The offset to use when returning contacts */
		offset?: number;
		/** The order in which the contacts can be returned. See the area for details on the ordering options. */
		order?: string;
		/** A comma-separated list of fields that should exist for the contacts returned. Useful for only getting contacts with an email address or phone number. */
		required?: string;
		/** Determines the way the result is returned. Valid options are "mini" and "full". */
		type?: string;
	};
	'contacts.listByApp': {
		app_id: number;
		/** A value for the required field. For text fields partial matches will be returned. */
		'{field}'?: string;
		/** The maximum number of contacts that should be returned */
		limit?: number;
		/** The offset to use when returning contacts */
		offset?: number;
		/** The order in which the contacts can be returned. See the area for details on the ordering options. */
		order?: string;
	};
	'contacts.listByOrg': {
		org_id: number;
		/** A value for the required field. For text fields partial matches will be returned. */
		'{field}'?: string;
		/** The types of contacts to return, can be either "user" or "space". Separate by comma to get multiple types, or leave blank for all contacts. */
		contact_type?: 'user' | 'space';
		/** True to exclude self, False to include self. */
		exclude_self?: boolean;
		/** The maximum number of contacts that should be returned */
		limit?: number;
		/** The offset to use when returning contacts */
		offset?: number;
		/** The order in which the contacts can be returned. See the area for details on the ordering options. */
		order?: string;
		/** A comma-separated list of fields that should exist for the contacts returned. Useful for only getting contacts with an email address or phone number. */
		required?: string;
		/** Determines the way the result is returned. Valid options are "mini" and "full". */
		type?: string;
	};
	'contacts.listBySpace': {
		space_id: number;
		/** A value for the required field. For text fields partial matches will be returned. */
		'{field}'?: string;
		/** The types of contacts to return, can be either "user" or "space". Separate by comma to get multiple types, or leave blank for all contacts. */
		contact_type?: 'user' | 'space';
		/** True to exclude self, False to include self. */
		exclude_self?: boolean;
		/** The maximum number of contacts that should be returned */
		limit?: number;
		/** The offset to use when returning contacts */
		offset?: number;
		/** The order in which the contacts can be returned. See the area for details on the ordering options. */
		order?: string;
		/** A comma-separated list of fields that should exist for the contacts returned. Useful for only getting contacts with an email address or phone number. */
		required?: string;
		/** Determines the way the result is returned. Valid options are "mini" and "full". */
		type?: string;
	};
	'contacts.listLinkedAccountContacts': {
		linked_account_id: number;
		/** True if the contacts returned should be contactable (for invite, task assignment, etc.). False if this is not required. */
		contactable?: boolean;
		/** The limit on the number of results returned */
		limit?: number;
		/** A partial name to search for */
		name?: string;
		/** The offset to use when returning the list */
		offset?: number;
	};
	'contacts.listSkills': {
		/** The maximum number of skills to return */
		limit?: number;
		/** The optional text to search for in the skills */
		text?: string;
	};
	'contacts.update': {
		profile_id: number;
		/** The contact fields to change, by name (see contacts.createSpaceContact for the fields). A field takes one value or a list. */
		body: Record<string, PodioJsonValue>;
	};
	'contacts.updateField': {
		profile_id: number;
		key: string;
		/** The new value for the profile field. */
		value?: PodioJsonValue;
	};
	'conversations.addParticipants': {
		conversation_id: number;
		/** The new participants to add to the conversation */
		participants?: Array<number>;
	};
	'conversations.addParticipantsV2': {
		conversation_id: number;
		/** The list of people to grant access to. This is a list of contact identifiers */
		participants?: Array<{
			type: string;
			id: number | string;
		}>;
	};
	'conversations.countFlagged': {
		flag: string;
	};
	'conversations.create': {
		/** The subject of the conversation */
		subject?: string;
		/** The body of the first message in the conversation */
		text?: string;
		/** The list of file ids to be attached to the initial message */
		file_ids?: Array<number>;
		/** List of participants in the conversation (not including the sender) */
		participants?: Array<number>;
		/** [OPTIONAL] The id of an embedded link that has been created with the Add an mebed operation in the Embed area */
		embed_id?: number;
		/** The url to be attached */
		embed_url?: string;
		/** Data about any chat/video session */
		session?: {
			/** The type of session, either "normal" or "omega" */
			type?: 'normal' | 'omega';
			/** The data for joining the session, depends on the type of session */
			data?: PodioJsonValue;
		};
	};
	'conversations.createOnObject': {
		ref_type: string;
		ref_id: number;
		/** The subject of the conversation */
		subject?: string;
		/** The body of the first message in the conversation */
		text?: string;
		/** The list of file ids to be attached to the initial message */
		file_ids?: Array<number>;
		/** List of participants in the conversation (not including the sender) */
		participants?: Array<number>;
		/** [OPTIONAL] The id of an embedded link that has been created with the Add an mebed operation in the Embed area */
		embed_id?: number;
		/** The url to be attached */
		embed_url?: string;
		/** Data about any chat/video session */
		session?: {
			/** The type of session, either "normal" or "omega" */
			type?: 'normal' | 'omega';
			/** The data for joining the session, depends on the type of session */
			data?: PodioJsonValue;
		};
	};
	'conversations.createV2': {
		/** The subject of the conversation */
		subject?: string;
		/** The body of the first message in the conversation */
		text?: string;
		/** The list of file ids to be attached to the initial message */
		file_ids?: Array<number>;
		/** List of participants in the conversation (not including the sender) */
		participants?: Array<{
			type: string;
			id: number | string;
		}>;
		/** [OPTIONAL] The id of an embedded link that has been created with the Add an mebed operation in the Embed area */
		embed_id?: number;
		/** The url to be attached */
		embed_url?: string;
		/** Data about any chat/video session */
		session?: {
			/** The type of session, either "normal" or "omega" */
			type?: 'normal' | 'omega';
			/** The data for joining the session, depends on the type of session */
			data?: PodioJsonValue;
		};
	};
	'conversations.get': {
		conversation_id: number;
	};
	'conversations.getDirect': {
		user_id: number;
	};
	'conversations.getEvent': {
		event_id: number;
	};
	'conversations.leave': {
		conversation_id: number;
	};
	'conversations.list': {
		/** The maximum number of conversations/events to return */
		limit?: number;
		/** The offset into the list of conversations/events to return */
		offset?: number;
	};
	'conversations.listEvents': {
		conversation_id: number;
		/** The maximum number of conversations/events to return */
		limit?: number;
		/** The offset into the list of conversations/events to return */
		offset?: number;
	};
	'conversations.listFlagged': {
		flag: string;
		/** The maximum number of conversations/events to return */
		limit?: number;
		/** The offset into the list of conversations/events to return */
		offset?: number;
	};
	'conversations.listOnObject': {
		ref_type: string;
		ref_id: number;
	};
	'conversations.markAllRead': Record<string, never>;
	'conversations.markRead': {
		conversation_id: number;
	};
	'conversations.markUnread': {
		conversation_id: number;
	};
	'conversations.reply': {
		conversation_id: number;
		/** The text of the reply */
		text?: string;
		/** The list of file ids to be attached to the message */
		file_ids?: Array<number>;
		/** [OPTIONAL] The id of an embedded link that has been created with the Add an mebed operation in the Embed area */
		embed_id?: number;
		/** The url to be attached */
		embed_url?: string;
	};
	'conversations.replyV2': {
		conversation_id: number;
		/** The text of the reply */
		text?: string;
		/** The list of file ids to be attached to the message */
		file_ids?: Array<number>;
		/** [OPTIONAL] The id of an embedded link that has been created with the Add an mebed operation in the Embed area */
		embed_id?: number;
		/** The url to be attached */
		embed_url?: string;
	};
	'conversations.search': {
		/** The maximum number of conversations/events to return */
		limit?: number;
		/** The offset into the list of conversations/events to return */
		offset?: number;
	};
	'conversations.star': {
		conversation_id: number;
	};
	'conversations.unstar': {
		conversation_id: number;
	};
	'devices.installApp': {
		app_id: number;
	};
	'email.exportContactForReference': {
		name: string;
		ref_type: string;
		ref_id: number;
		/** The id of the linked account to export to. The linked account must support the capability "addressbook". */
		linked_account_id?: number;
	};
	'email.exportGlobalContact': {
		name: string;
		/** The id of the linked account to export to. The linked account must support the capability "addressbook". */
		linked_account_id?: number;
	};
	'email.getAppConfig': {
		app_id: number;
	};
	'email.getContactForReference': {
		name: string;
		ref_type: string;
		ref_id: number;
	};
	'email.getContactForReferenceVcard': {
		name: string;
		ref_type: string;
		ref_id: number;
	};
	'email.getGlobalContact': {
		name: string;
	};
	'email.getGlobalContactVcard': {
		name: string;
	};
	'email.getGroups': Record<string, never>;
	'email.updateAppConfig': {
		app_id: number;
		/** True if attachments are allowed, false otherwise */
		attachments?: boolean;
		/** The mapping from fields in the app to email content */
		mappings?: Record<string, PodioJsonValue>;
	};
	'email.updateGroups': {
		/** True if digest is enabled, false otherwise */
		digest?: boolean;
		/** True if bulletin is enabled, false otherwise */
		bulletin?: boolean;
		/** True if is enabled, false otherwise */
		reference?: boolean;
		/** True if is enabled, false otherwise */
		message?: string;
		/** True if is enabled, false otherwise */
		space?: boolean;
		/** True if is enabled, false otherwise */
		subscription?: boolean;
	};
	'embeds.create': {
		/** The absolute url of the link to fetch metadata for including protocol */
		url?: string;
		/** "immediate" if the lookup should be performed immediately, before returning from the call, or "delayed" if the lookup can be performed delayed (optional, default is "immediate") */
		mode?: string;
	};
	'files.attach': {
		file_id: number;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The type of object the file should be attached to */
		ref_type?: string;
		/** The id of the object the file should be attached to */
		ref_id?: number;
	};
	'files.copy': {
		file_id: number;
	};
	'files.delete': {
		file_id: number;
	};
	'files.download': {
		/** The id of the file. */
		file_id: number;
	};
	'files.get': {
		file_id: number;
	};
	'files.list': {
		/** The type of the entity the file is attached to. Can be one of {"item", "status", "task" and "space"}. */
		attached_to?: string;
		/** The entities that created the file. See auth objects on the view area for details. */
		created_by?: string;
		/** The from and to date the file was created between. For valid operations see date filtering under the view area. */
		created_on?: string;
		/** The type of the file. Can be one of {"image", "application", "video", "text", "audio"}. */
		filetype?: string;
		/** Which provider actually hosts the files. Currently can be one of {"podio", "google", "boxnet", "dropbox", "evernote", "live", "sharefile", "sugarsync", "yousendit"}. */
		hosted_by?: string;
		/** The maximum number of files to return */
		limit?: number;
		/** How the files should be sorted. Can be one of {"name", "created_on"} */
		sort_by?: string;
		/** True for to sort in descending order, false in ascending */
		sort_desc?: boolean;
	};
	'files.listByApp': {
		app_id: number;
		/** The type of the entity the file is attached to. Can be one of {"item", "status", "task" and "space"}. */
		attached_to?: string;
		/** The entities that created the file. See auth objects on the view area for details. */
		created_by?: string;
		/** The from and to date the file was created between. For valid operations see date filtering under the view area. */
		created_on?: string;
		/** The type of the file. Can be one of {"image", "application", "video", "text", "audio"}. */
		filetype?: string;
		/** Which provider actually hosts the files. Currently can be one of {"podio", "google", "boxnet", "dropbox", "evernote", "live", "sharefile", "sugarsync", "yousendit"}. */
		hosted_by?: string;
		/** The maximum number of files to return */
		limit?: number;
		/** The offset to use when returning files to be used for pagination. */
		offset?: number;
		/** How the files should be sorted. Can be one of {"name", "created_on"} */
		sort_by?: string;
		/** True for to sort in descending order, false in ascending */
		sort_desc?: boolean;
	};
	'files.listBySpace': {
		space_id: number;
		/** The type of the entity the file is attached to. Can be one of {"item", "status", "task" and "space"}. */
		attached_to?: string;
		/** The entities that created the file. See auth objects on the view area for details. */
		created_by?: string;
		/** The from and to date the file was created between. For valid operations see date filtering under the view area. */
		created_on?: string;
		/** The type of the file. Can be one of {"image", "application", "video", "text", "audio"}. */
		filetype?: string;
		/** Which provider actually hosts the files. Currently can be one of {"podio", "google", "boxnet", "dropbox", "evernote", "live", "sharefile", "sugarsync", "yousendit"}. */
		hosted_by?: string;
		/** The maximum number of files to return */
		limit?: number;
		/** The offset to use when returning files to be used for pagination. */
		offset?: number;
		/** How the files should be sorted. Can be one of {"name", "created_on"} */
		sort_by?: string;
		/** True for to sort in descending order, false in ascending */
		sort_desc?: boolean;
	};
	'files.listLatestBySpace': {
		space_id: number;
		/** The limit of how many files should be returned. Cannot be any higher than 50. */
		limit?: number;
		/** The offset to use when returning files to be used for pagination. */
		offset?: number;
	};
	'files.listLinkedAccount': {
		linked_account_id: number;
		/** Return only files under the given folder */
		external_folder_id?: number;
		/** The type of the file. Can be one of {"image", "application", "video", "text", "audio"}. */
		filetype?: string;
		/** The maximum number of documents to be returned */
		limit?: number;
		/** Filter the files and folders by the name */
		name?: string;
		/** Sort the files by the given attribute. The available sorting options are: name mimetype created_on updated_on */
		sort_by?: string;
		/** False to sort in ascending order, true in descending */
		sort_desc?: boolean;
	};
	'files.replace': {
		file_id: number;
		/** The id of the old file that should be replacd with the new file */
		old_file_id?: number;
	};
	'files.update': {
		file_id: number;
		/** The new description of the file */
		description?: string;
	};
	'files.upload': {
		/** The file contents. */
		source: FileInput;
		/** The file name, with its extension. */
		filename: string;
	};
	'files.uploadLinkedAccount': {
		linked_account_id: number;
		/** The unique identifier of the file returned by the get files method */
		external_file_id?: number;
		/** Indicates if the current permissions of the file should be preserved (optional) */
		preserve_permissions?: boolean;
	};
	'flows.create': {
		ref_type: string;
		ref_id: number;
		/** The name of the flow */
		name?: string;
		/** The type of the flow, currently only supports "item.create" and "item.update" */
		type?: string;
		/** The configuration for the cause of the flow (see below) */
		config?: PodioJsonValue;
		/** The list of effects to add */
		effects?: Array<{
			/** The type of effect */
			type?: string;
			/** The expressions for each effect attribute */
			attributes?: Record<string, PodioJsonValue>;
		}>;
	};
	'flows.delete': {
		flow_id: number;
	};
	'flows.get': {
		flow_id: number;
	};
	'flows.getContext': {
		flow_id: number;
	};
	'flows.list': {
		ref_type: string;
		ref_id: number;
	};
	'flows.listAttributes': {
		ref_type: string;
		ref_id: number;
		/** Details about the cause */
		cause?: {
			/** The type of the cause */
			type?: string;
			/** The configuration of the cause, if any */
			config?: PodioJsonValue;
		};
		/** Details about the effect */
		effect?: {
			/** The type of the effect */
			type?: string;
			/** The configuration of the effect, if any */
			config?: PodioJsonValue;
			/** The id of the attribute to get possible variables for */
			attribute_id?: number;
		};
	};
	'flows.listEffectAttributes': {
		ref_type: string;
		ref_id: number;
		/** The type of the effect */
		type?: string;
		/** The configuration of the effect, if any */
		config?: PodioJsonValue;
	};
	'flows.update': {
		flow_id: number;
		/** The new name of the flow */
		name?: string;
		/** The configuration for the cause of the flow */
		config?: PodioJsonValue;
		/** The list of effects to add */
		effects?: Array<{
			/** The id of the existing effect */
			effect_id?: number;
			/** The type of effect */
			type?: string;
			/** The expressions for each effect attribute */
			values?: Record<string, PodioJsonValue>;
		}>;
	};
	'forms.activate': {
		form_id: number;
	};
	'forms.create': {
		app_id: number;
		/** The settings of the form */
		settings?: {
			/** True if captcha is enabled, false otherwise */
			captcha?: boolean;
			/** The texts used for the form */
			text?: {
				/** A heading to display when the webform is not embedded (OPTIONAL) */
				heading?: string;
				/** An explanatory text to display when the webform is not embedded (OPTIONAL) */
				description?: string;
				/** The text for the submit button */
				submit?: string;
				/** The text when the form was successfully submitted */
				success?: string;
			};
			/** The theme to use, for a list of valid themes see the area */
			theme?: string;
			/** Optional inline css to include in the form */
			css?: string;
		};
		/** The list of domains where the form can be used */
		domains?: Array<string>;
		/** The id and settings for each field */
		fields?: Array<{
			/** The id of the field */
			field_id?: number;
			/** [OPTIONAL] { ... } (The settings of the field which depends on the type of the field. See area for more information) */
			settings?: PodioJsonValue;
		}>;
		/** True if attachments are allowed, false otherwise */
		attachments?: boolean;
	};
	'forms.deactivate': {
		form_id: number;
	};
	'forms.delete': {
		form_id: number;
	};
	'forms.get': {
		form_id: number;
	};
	'forms.list': {
		app_id: number;
	};
	'forms.update': {
		form_id: number;
		/** The settings of the form */
		settings?: {
			/** True if captcha is enabled, false otherwise */
			captcha?: boolean;
			/** The texts used for the form */
			text?: {
				/** A heading to display when the webform is not embedded (OPTIONAL) */
				heading?: string;
				/** An explanatory text to display when the webform is not embedded (OPTIONAL) */
				description?: string;
				/** The text for the submit button */
				submit?: string;
				/** The text when the form was successfully submitted */
				success?: string;
			};
			/** The theme to use, for a list of valid themes see the area */
			theme?: string;
			/** Optional inline css to include in the form */
			css?: string;
		};
		/** The list of domains where the form can be used */
		domains?: Array<string>;
		/** The id and settings for each field */
		fields?: Array<{
			/** The id of the field */
			field_id?: number;
			/** [OPTIONAL] { ... } (The settings of the field which depends on the type of the field. See area for more information) */
			settings?: PodioJsonValue;
		}>;
		/** True if attachments are allowed, false otherwise */
		attachments?: boolean;
	};
	'friends.remove': {
		/** Comma-separated ids. */
		user_ids: string;
	};
	'grants.count': {
		ref_type: string;
		ref_id: number;
	};
	'grants.create': {
		ref_type: string;
		ref_id: number;
		/** The list of people to grant access to. This is a list of contact identifiers */
		people?: Array<{
			type: string;
			id: number | string;
		}>;
		/** The action required of the people, either "view", "comment" or "rate", or left out */
		action?: 'view' | 'comment' | 'rate';
		/** Any special message to the users */
		message?: string;
		/** The level of access the users should have, either "edit" or "view" (Only applicable for item sharing. Access level is decided via a different mechanism for app sharing) */
		access_level?: 'edit' | 'view';
		/** Whether shared as employee or client to some user. Optional arg for app sharing only. */
		shared_as_client?: boolean;
	};
	'grants.getOwn': {
		ref_type: string;
		ref_id: number;
	};
	'grants.list': {
		ref_type: string;
		ref_id: number;
	};
	'grants.listOwnOnOrg': {
		org_id: number;
	};
	'grants.listToUserOnSpace': {
		space_id: number;
		user_id: number;
	};
	'grants.remove': {
		ref_type: string;
		ref_id: number;
		user_id: number;
	};
	'grants.removeAll': {
		ref_type: string;
		ref_id: number;
	};
	'grants.update': {
		ref_type: string;
		ref_id: number;
		user_id: number;
		/** The new access level for the grant, either "edit" or "view" */
		access_level?: 'edit' | 'view';
	};
	'hooks.create': {
		ref_type: string;
		ref_id: number;
		/** The url of endpoint */
		url?: string;
		/** The type of events to listen to, see the area for options */
		type?: string;
	};
	'hooks.delete': {
		hook_id: number;
	};
	'hooks.list': {
		ref_type: string;
		ref_id: number;
	};
	'hooks.requestVerification': {
		hook_id: number;
	};
	'hooks.validateVerification': {
		hook_id: number;
		/** The verification code */
		code?: string;
	};
	'importer.getInfo': {
		file_id: number;
	};
	'importer.importItems': {
		file_id: number;
		app_id: number;
		/** The mappings between fields and columns */
		mappings?: Array<{
			/** The id of the field in the app */
			field_id?: number;
			/** True of the values for the field is unique, false otherwise */
			unique?: boolean;
			/** Which value should be mapped for the field, depends on the type of field */
			value?: PodioJsonValue;
		}>;
		/** The id of the column to read tags from, if any */
		tags_column_id?: number;
		/** The id of the column to read the app item id from, if any */
		app_item_id_column_id?: number;
	};
	'importer.importSpaceContacts': {
		file_id: number;
		space_id: number;
		/** The mappings of the fields on the contact */
		mappings?: Array<Record<string, PodioJsonValue>>;
	};
	'importer.preview': {
		file_id: number;
		row: number;
		/** The id of the app the values should be imported into */
		app_id?: number;
		/** The mappings between fields and columns */
		mappings?: Array<{
			/** The id of the field in the app */
			field_id?: number;
			/** True of the values for the field is unique, false otherwise */
			unique?: boolean;
			/** Which value should be mapped for the field, depends on the type of field */
			value?: PodioJsonValue;
		}>;
		/** The id of the column to read tags from, if any */
		tags_column_id?: number;
		/** The id of the column to read the app item id from, if any */
		app_item_id_column_id?: number;
	};
	'integrations.create': {
		app_id: number;
		/** The type of integration, see the area for available types */
		type?: string;
		/** True if updates should be silent, false otherwise */
		silent?: boolean;
		/** The configuration of the integration, which depends on the above type */
		config?: Record<string, PodioJsonValue>;
	};
	'integrations.delete': {
		app_id: number;
	};
	'integrations.get': {
		app_id: number;
	};
	'integrations.listFields': {
		app_id: number;
	};
	'integrations.update': {
		app_id: number;
		/** True if updates should be silent, false otherwise */
		silent?: boolean;
		/** The configuration of the integration, which depends on the type of integration */
		config?: Record<string, PodioJsonValue>;
	};
	'integrations.updateMapping': {
		app_id: number;
		body: Record<string, PodioJsonValue>;
	};
	'items.calculate': {
		app_id: number;
		/** The maximum number of results to return, defaults to 15 */
		limit?: number;
		/** The type of aggregation, either "sum", "average", "count", "mininum" or "maximum" */
		aggregation?: 'sum' | 'average' | 'count' | 'mininum' | 'maximum';
		/** The formula parts */
		formula?: Array<{
			/** The type of formula entry, either "field", "number" or "operator" */
			type?: 'field' | 'number' | 'operator';
			/** The value which depends on the type */
			value?: PodioJsonValue;
		}>;
		/** The groupings to be applied */
		groupings?: Array<{
			/** The type of grouping, either "field" or "revision" */
			type?: 'field' | 'revision';
			/** The value of the grouping, depends on the type */
			value?: string;
			/** The sub value of the grouping, depends on the type */
			sub_value?: PodioJsonValue;
		}>;
		/** The filters to apply */
		filters?: Array<{
			/** The key for the filter */
			key?: string;
			/** The values for the filter */
			values?: PodioJsonValue;
		}>;
	};
	'items.clone': {
		item_id: number;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
	};
	'items.count': {
		app_id: number;
		/** The key with corresponding value to use for filtering the results. For the valid keys and values see the filter area. For list filtering (state, app, member), the value is given as a semi-colon-separated list, f.ex. "1;2" or "active;deleted". To include items with a field not set to any value… */
		'{key}'?: string;
		/** Applies the given view, if set to 0, the last used view will be used */
		view_id?: number;
	};
	'items.create': {
		app_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The external id of the item. This can be used to hold a reference to the item in an external system. */
		external_id?: string;
		/** The values for each field */
		fields?: Record<string, PodioJsonValue>;
		/** Temporary files that have been uploaded and should be attached to this item */
		file_ids?: Array<number>;
		/** The tags to put on the item */
		tags?: Array<string>;
		/** Optional reminder on this task */
		reminder?: {
			/** Minutes (integer) to remind before the due date */
			remind_delta?: number;
		};
		/** The recurrence for the task, if any */
		recurrence?: {
			/** The name of the recurrence, "weekly", "monthly" or "yearly" */
			name?: string;
			/** The configuration for the recurrence, depends on the type */
			config?: {
				/** List of weekdays ("monday", "tuesday", etc) (for "weekly") */
				days?: Array<
					| 'monday'
					| 'tuesday'
					| 'wednesday'
					| 'thursday'
					| 'friday'
					| 'saturday'
					| 'sunday'
				>;
				/** When to repeat, "day_of_week" or "day_of_month" (for "monthly") */
				repeat_on?: string;
			};
			/** The step size, 1 or more */
			step?: number;
			/** The latest date the recurrence should take place */
			until?: string;
		};
		/** The linked account to use for the meeting */
		linked_account_id?: number;
		/** The reference for the new item, if any */
		ref?: {
			/** The type of the reference, currently only "item" */
			type?: string;
			/** The id of the reference */
			id?: PodioJsonValue;
		};
	};
	'items.delete': {
		item_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
	};
	'items.deleteMany': {
		app_id: number;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** An explicit list of item ids to be deleted */
		item_ids?: Array<number>;
		/** The id of the saved view whose items are to be deleted. Ignored if "item_ids" is given. */
		view_id?: number;
		/** The filters to apply. Ignored if "item_ids" is given. */
		filters?: Record<string, PodioJsonValue>;
	};
	'items.deleteReference': {
		item_id: number;
	};
	'items.export': {
		app_id: number;
		exporter: string;
		/** The maximum number of items to export, if any */
		limit?: number;
		/** The offset into the list of items to export */
		offset?: number;
		/** The id of the view to use, 0 means last used view, blank means no view */
		view_id?: number;
		/** The sorting order if not using predefined filter */
		sort_by?: string;
		/** True if sorting should be descending, false otherwise */
		sort_desc?: boolean;
		/** The list of filters to apply, see the filtering area for details */
		filters?: Array<Record<string, PodioJsonValue>>;
		/** False if email fields should be grouped together, True (default) otherwise */
		split_email_by_type?: boolean;
		/** False if email fields should be grouped together, True (default) otherwise */
		split_phone_by_type?: boolean;
	};
	'items.exportXlsx': {
		app_id: number;
		/** The key with corresponding value to use for filtering the results. For the valid keys and values see the filter area. For list filtering (state, app, member), the value is given as a semi-colon-separated list, f.ex. "1;2" or "active;deleted". To include items with a field not set to any value… */
		'{key}'?: string;
		deleted_columns?: boolean;
		/** The number of items to return, maximum is 1000 */
		limit?: number;
		/** The offset from the start of the items returned */
		offset?: number;
		/** If true the given view is remembered for the user, otherwise it is not. */
		remember?: boolean;
		/** How the items should be sorted. For the possible options, see the filter area. */
		sort_by?: string;
		/** Use true to sort descending, use false to sort ascending */
		sort_desc?: boolean;
		/** Applies the given view, if set to 0, the last used view will be used */
		view_id?: number;
	};
	'items.filter': {
		app_id: number;
		/** Space_id to filter items from */
		space_id?: number;
		/** The sort order to use */
		sort_by?: string;
		/** True to sort descending, false otherwise */
		sort_desc?: boolean;
		/** The filters to apply */
		filters?: Record<string, PodioJsonValue>;
		/** The maximum number of items to return, defaults to 30 */
		limit?: number;
		/** The offset into the returned items, defaults to 0 */
		offset?: number;
		/** True if the view should be remembered, false otherwise */
		remember?: boolean;
	};
	'items.filterByView': {
		app_id: number;
		view_id: number;
		/** The maximum number of items to return, defaults to 30 */
		limit?: number;
		/** The offset into the returned items, defaults to 0 */
		offset?: number;
		/** True if the view should be remembered, false otherwise */
		remember?: boolean;
		/** The sort order to use. If left out, will use the sort order from the view */
		sort_by?: string;
		/** True to sort descending, false otherwise. If left out, will use the sort order from the view */
		sort_desc?: boolean;
	};
	'items.findReferenceable': {
		field_id: number;
		/** The maximum number of results to return */
		limit?: number;
		/** If supplied the items with these ids will not be returned */
		not_item_id?: number;
		/** The text to search for. The search will be lower case, and with a wildcard in each end. */
		text?: string;
	};
	'items.get': {
		item_id: number;
		/** If true marks any new notifications on the given item as viewed, otherwise leaves any notifications untouched */
		mark_as_viewed?: boolean;
	};
	'items.getAppValues': {
		app_id: number;
	};
	'items.getByAppItemId': {
		app_id: number;
		app_item_id: number;
	};
	'items.getByExternalId': {
		app_id: number;
		external_id: string;
	};
	'items.getClone': {
		item_id: number;
	};
	'items.getFieldRange': {
		field_id: number;
	};
	'items.getFieldValues': {
		item_id: number;
		field_id: number;
	};
	'items.getFieldValuesV2': {
		item_id: number;
		field_or_external_id: number | string;
	};
	'items.getMeetingUrl': {
		item_id: number;
	};
	'items.getRecalcStatus': {
		item_id: number;
		field_id: number;
	};
	'items.getReferencePreview': {
		item_id: number;
		field_id: number;
	};
	'items.getRevision': {
		item_id: number;
		revision: number;
	};
	'items.getRevisionDiff': {
		item_id: number;
		revision_from: number;
		revision_to: number;
	};
	'items.getTopFieldValues': {
		field_id: number;
		/** The maximum number of results to return */
		limit?: number;
		/** If supplied the items with these ids will not be returned */
		not_item_id?: number;
	};
	'items.getValues': {
		item_id: number;
	};
	'items.getValuesV2': {
		item_id: number;
	};
	'items.listReferences': {
		item_id: number;
		/** The maximum number of Items returned */
		limit?: number;
	};
	'items.listReferencesByField': {
		item_id: number;
		field_id: number;
		/** The maximum number of items to return */
		limit?: number;
		/** The offset from the start of the items returned */
		offset?: number;
	};
	'items.listRevisions': {
		item_id: number;
	};
	'items.rearrange': {
		item_id: number;
		/** The changes to the values */
		values?: Record<string, PodioJsonValue>;
		/** Any changes to priority */
		priority?: {
			/** The id of the item that should be below this item */
			below?: number;
			/** The id of the item that should be above this item */
			above?: number;
		};
	};
	'items.revertRevision': {
		item_id: number;
		revision: number;
	};
	'items.revertToRevision': {
		item_id: number;
		revision: number;
	};
	'items.setParticipation': {
		item_id: number;
		/** The new status, either "invited", "accepted", "declined" or "tentative" */
		status?: 'invited' | 'accepted' | 'declined' | 'tentative';
	};
	'items.update': {
		item_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The revision of the item that is being updated. This is optional */
		revision?: number;
		/** The new external_id of the item */
		external_id?: string;
		/** The values for each field, see the create item operation for details */
		fields?: PodioJsonValue;
		/** The list of attachments */
		file_ids?: Array<number>;
		/** The list of tags */
		tags?: Array<string>;
		/** Optional reminder on this task */
		reminder?: {
			/** Minutes (integer) to remind before the due date */
			remind_delta?: number;
		};
		/** The recurrence for the task, if any */
		recurrence?: {
			/** The name of the recurrence, "weekly", "monthly" or "yearly" */
			name?: string;
			/** The configuration for the recurrence, depends on the type */
			config?: {
				/** List of weekdays ("monday", "tuesday", etc) (for "weekly") */
				days?: Array<
					| 'monday'
					| 'tuesday'
					| 'wednesday'
					| 'thursday'
					| 'friday'
					| 'saturday'
					| 'sunday'
				>;
				/** When to repeat, "day_of_week" or "day_of_month" (for "monthly") */
				repeat_on?: string;
			};
			/** The step size, 1 or more */
			step?: number;
			/** The latest date the recurrence should take place */
			until?: string;
		};
		/** The linked account to use for meetings */
		linked_account_id?: number;
		/** The reference of the item */
		ref?: {
			/** The type of reference */
			type?: string;
			/** The id of the reference */
			id?: PodioJsonValue;
		};
	};
	'items.updateFieldValues': {
		item_id: number;
		field_or_external_id: number | string;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The field's new values: a list of values, or one value object (see items.create for the value formats). */
		body: PodioJsonValue;
	};
	'items.updateValues': {
		item_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The field values to set, keyed by `field_id` or `external_id` (see items.create for the value formats). */
		body: Record<string, PodioJsonValue>;
	};
	'layouts.delete': {
		app_id: number;
		layout_type: 'badge' | 'relationship';
	};
	'layouts.get': {
		app_id: number;
		badge_type: string;
	};
	'layouts.getDefault': {
		app_id: number;
		layout_type: 'badge' | 'relationship';
	};
	'layouts.getItemBadge': {
		item_id: number;
		layout_type: string;
	};
	'layouts.update': {
		app_id: number;
		layout_type: 'badge' | 'relationship';
		/** Layout field specification */
		fields?: {
			/** "Content" field layout - can be null */
			content?: {
				/** "field", "fivestar" or "vitrual" */
				type?: string;
				/** Field_id for "field" type voting_id for "fivestar﻿" type string value for "virtual" type: "created_on", "created_by", "last_edit_by", "comment_count", "file_count", "app_item_id", "tags" */
				id?: PodioJsonValue;
			};
			/** "Details 1" field layout - can be null */
			details_1?: Record<string, PodioJsonValue>;
			/** "Details 2" field layout - can be null */
			details_2?: Record<string, PodioJsonValue>;
			/** "Details 3" field layout - can be null */
			details_3?: Record<string, PodioJsonValue>;
			/** "Details 4" field layout - can be null */
			details_4?: Record<string, PodioJsonValue>;
			/** "Header" field layout - can be null */
			header?: Record<string, PodioJsonValue>;
		};
	};
	'linkedAccounts.list': {
		/** The required capability. Can be one of the following: contactsfilesmeetingscalendarprofilemessagesocialaddressbook */
		capability?: string;
		/** Can be used to limit the check to only a single provider Valid options are: google legacy_google google_apps citrix share_fiel */
		provider?: string;
	};
	'notifications.countNew': Record<string, never>;
	'notifications.get': {
		notification_id: number;
	};
	'notifications.getSettings': Record<string, never>;
	'notifications.list': {
		/** The type of the context to get notifications for, f.ex. "conversation", "item" or "task" */
		context_type?: string;
		/** The earliest date and time to return notifications from */
		created_from?: string;
		/** The latest date and time to return notifications from */
		created_to?: string;
		/** "incoming" to get incoming notifications, "outgoing" to get outgoing notifications */
		direction?: string;
		/** The maximum number of notifications to return, maxium is "100" */
		limit?: number;
		/** The offet into the returned notifications */
		offset?: number;
		/** False to get only unstarred notifications, true to get only starred notifications, leave blank for both */
		starred?: boolean;
		/** A type of notification, see the area for possible types */
		type?: string;
		/** The user id of the other part of the notification */
		user_id?: number;
		/** False to get all unviewed notifications, true to get all viewed notifications, leave blank for both */
		viewed?: boolean;
		/** When returning only unviewed notifications (above), notifications viewed after the given date and time will also be returned. Use this to keep pagination even when some notifications has been viewed after initial page load. */
		viewed_from?: string;
	};
	'notifications.markAllViewed': Record<string, never>;
	'notifications.markUnviewed': {
		notification_id: number;
	};
	'notifications.markUnviewedByReference': {
		ref_type: string;
		ref_id: number;
	};
	'notifications.markViewed': {
		notification_id: number;
	};
	'notifications.markViewedByReference': {
		ref_type: string;
		ref_id: number;
	};
	'notifications.star': {
		notification_id: number;
	};
	'notifications.unstar': {
		notification_id: number;
	};
	'notifications.updateSettings': {
		/** True if digest emails should be sent out, false otherwise */
		digest?: boolean;
		/** True ifemails should be sent out for bulletins, false otherwise */
		bulletin?: boolean;
		/** True if emails should be sent when the user is referenced, false otherwise */
		reference?: boolean;
		/** True if emails should be sent for messages, false otherwise */
		message?: string;
		/** True if emails should be sent for space member changes, false otherwise */
		space?: boolean;
		/** True if emails should be sent for subscription notifications, false otherwise */
		subscription?: boolean;
	};
	'oauth.getScope': Record<string, never>;
	'orgs.create': {
		/** The name of the new organization */
		name?: string;
		/** The file id of the logo of the organization */
		logo?: number;
	};
	'orgs.createAppStoreProfile': {
		org_id: number;
		body: Record<string, PodioJsonValue>;
	};
	'orgs.deleteAppStoreProfile': {
		org_id: number;
	};
	'orgs.deleteMemberRole': {
		org_id: number;
		user_id: number;
	};
	'orgs.endMembership': {
		org_id: number;
		user_id: number;
	};
	'orgs.get': {
		org_id: number;
	};
	'orgs.getAppStoreProfile': {
		org_id: number;
	};
	'orgs.getByUrl': {
		/** The URL of the organization */
		url?: string;
	};
	'orgs.getLoginReport': {
		org_id: number;
		/** The number of weeks to return counting backwards from the previous week, but no more than 16. It will also never return data older than when the organization was created. */
		limit?: number;
		/** The offset into the weeks to return. */
		offset?: number;
	};
	'orgs.getMember': {
		org_id: number;
		user_id: number;
	};
	'orgs.getSpaceByUrl': {
		org_id: number;
		/** The full URL of the space. The URL does not have to be truncated to the space root, it can be the full URL of the resource. */
		url: string;
	};
	'orgs.list': Record<string, never>;
	'orgs.listAdminOrgsByEmail': {
		email: string;
	};
	'orgs.listAdmins': {
		org_id: number;
	};
	'orgs.listAllSpaces': {
		org_id: number;
	};
	'orgs.listMemberSpaceMemberships': {
		org_id: number;
		user_id: number;
	};
	'orgs.listMembers': {
		org_id: number;
		/** The limit on the number of results returned */
		limit?: number;
		/** The type of members that should be returned. Possible values are: employee external admin regular guest premium */
		member_type?: string;
		/** The offset to use when returning the list */
		offset?: number;
		/** Any search term to match. */
		query?: string;
		/** The sorting order of the results returned. Valid options are "name" and "last_seen_on". */
		sort_by?: string;
		/** True if the results should be sorted descending, false otherwise. */
		sort_desc?: boolean;
	};
	'orgs.listShared': {
		user_id: number;
	};
	'orgs.listSpaces': {
		org_id: number;
	};
	'orgs.searchMembers': {
		org_id: number;
	};
	'orgs.update': {
		org_id: number;
		/** The name of the new organization */
		name?: string;
		/** The new subdomain of the URL of the organization, defaults to the existing URL */
		url_label?: string;
		/** The file id of the logo of the organization */
		logo?: number;
	};
	'orgs.updateAppStoreProfile': {
		org_id: number;
		body: Record<string, PodioJsonValue>;
	};
	'questions.answer': {
		question_id: number;
		/** The id of the option that is the answer */
		question_option_id?: number;
	};
	'questions.create': {
		ref_type: string;
		ref_id: number;
		/** The text of the question */
		text?: string;
		/** The list of options */
		options?: Array<string>;
	};
	'questions.listAnswers': {
		question_id: number;
	};
	'ratings.add': {
		ref_type: string;
		ref_id: number;
		rating_type: string;
		/** The value of the rating, see the area for information on the value to use */
		value?: string;
	};
	'ratings.get': {
		ref_type: string;
		ref_id: number;
		rating_type: string;
		user_id: number;
	};
	'ratings.getLikeCount': {
		ref_type: string;
		ref_id: number;
	};
	'ratings.getOwn': {
		ref_type: string;
		ref_id: number;
		rating_type: string;
	};
	'ratings.list': {
		ref_type: string;
		ref_id: number;
		rating_type: string;
	};
	'ratings.listAll': {
		ref_type: string;
		ref_id: number;
	};
	'ratings.listLikedBy': {
		ref_type: string;
		ref_id: number;
		/** How many profiles that liked something to return. */
		limit?: number;
	};
	'ratings.remove': {
		ref_type: string;
		ref_id: number;
		rating_type: string;
	};
	'recurrences.delete': {
		ref_type: string;
		ref_id: number;
	};
	'recurrences.get': {
		ref_type: string;
		ref_id: number;
	};
	'recurrences.set': {
		ref_type: string;
		ref_id: number;
		/** The name of the recurrence, "weekly", "monthly" or "yearly" */
		name?: string;
		/** The configuration for the recurrence, depends on the type */
		config?: {
			/** List of weekdays ("monday", "tuesday", etc) (for "weekly") */
			days?: Array<
				| 'monday'
				| 'tuesday'
				| 'wednesday'
				| 'thursday'
				| 'friday'
				| 'saturday'
				| 'sunday'
			>;
			/** When to repeat, "day_of_week" or "day_of_month" (for "monthly") */
			repeat_on?: string;
		};
		/** The step size, 1 or more */
		step?: number;
		/** The latest date the recurrence should take place */
		until?: string;
	};
	'references.countAccessibleBy': {
		ref_type: string;
		ref_id: number;
	};
	'references.get': {
		ref_type: string;
		ref_id: number;
		/** If true, the response will include an "accessor_count" property, the number of users that have access to this object. */
		accessor_count?: boolean;
		/** The id of the context to check the reference against. */
		context_id?: number;
		/** The context type to check the reference against. Currently only supports "app". */
		context_type?: string;
	};
	'references.listAccessibleBy': {
		ref_type: string;
		ref_id: number;
		/** The maximum number of profiles to return for each access type */
		limit?: number;
		/** The offset into the profiles to return */
		offset?: number;
	};
	'references.resolveUrl': {
		/** The URL of the reference to resolve */
		url?: string;
	};
	'references.search': {
		/** The target use of the references. */
		target:
			| 'task_reference'
			| 'task_responsible'
			| 'alert'
			| 'conversation'
			| 'conversation_presence'
			| 'grant'
			| 'item_field'
			| 'item_created_by'
			| 'item_created_via'
			| 'item_location'
			| 'item_tags'
			| 'global_nav'
			| 'script_variables'
			| 'apps'
			| 'invite'
			| 'extension'
			| 'spaces'
			| 'flow_app_dependencies'
			| 'giphys'
			| 'hash_tag'
			| 'search_in'
			| 'search_by';
		/** The target's own parameters: item_field takes field_id (and not_item_ids); item_created_by, item_created_via and item_tags take app_id; item_location takes field_id and subfield; script_variables takes app_id (and field_id); task_responsible takes task_id; hash_tag takes context. */
		target_params?: {
			/** The field to search (item_field, item_location, script_variables). */
			field_id?: number;
			/** Item ids to leave out of the result (item_field). */
			not_item_ids?: Array<number>;
			/** The app (item_created_by, item_created_via, item_tags, script_variables). */
			app_id?: number;
			/** The location part to search on (item_location). */
			subfield?: 'country' | 'state' | 'city' | 'postal_code';
			/** The task you are editing (task_responsible). */
			task_id?: number;
			/** The context the hash tag will be on (hash_tag). */
			context?: {
				/** The type of the context. */
				type?: string;
				/** The id of the context. */
				id?: number;
			};
		};
		/** The text to search for (optional) */
		text?: string;
		/** The maximum number of results to return (optional) */
		limit?: number;
	};
	'reminders.delete': {
		ref_type: string;
		ref_id: number;
		/** Id of the reminder */
		reminder_id?: number;
	};
	'reminders.get': {
		ref_type: string;
		ref_id: number;
	};
	'reminders.set': {
		/** type of the object the reminder is on */
		ref_type: string;
		/** id of the object the reminder is on */
		ref_id: number;
		/** Minutes to remind before the due date of the object */
		remind_delta?: number;
	};
	'reminders.snooze': {
		ref_type: string;
		ref_id: number;
		/** Id of the reminder */
		reminder_id?: number;
	};
	'search.byAppInSpace': {
		app_id: number;
		space_id: number;
		/** The text to search for */
		query?: string;
		/** (optional) The number of results to return; up to 20 results are returned in one call. */
		limit?: number;
		/** (optional) The rank of the first search result to return (default=0) */
		offset?: number;
		/** The type of objects to search for. Can be one of "item", "task", "conversation", "app", "status", "file" and "profile" */
		ref_type?:
			| 'item'
			| 'task'
			| 'conversation'
			| 'app'
			| 'status'
			| 'file'
			| 'profile';
		/** True if the total counts should be returned for each ref_type */
		counts?: boolean;
	};
	'search.global': {
		/** The list of fields to search in. Can f.ex. be used to limit the search to the "title" field. */
		search_fields?: string;
		/** The text to search for */
		query?: string;
		/** (optional) The number of results to return; up to 20 results are returned in one call. */
		limit?: number;
		/** (optional) The rank of the first search result to return (default=0) */
		offset?: number;
		/** The type of objects to search for. Can be one of "item", "task", "conversation", "app", "status", "file" and "profile" */
		ref_type?:
			| 'item'
			| 'task'
			| 'conversation'
			| 'app'
			| 'status'
			| 'file'
			| 'profile';
	};
	'search.globalV2': {
		/** True if the counts for each type of object should be returned. */
		counts?: boolean;
		/** True if the highlights for each result should be returned, false otherwise. */
		highlights?: boolean;
		/** The maximum number of results to return. */
		limit?: number;
		/** The offset into the results to return. */
		offset?: number;
		/** The text to search for. */
		query?: string;
		/** Restrict the search to objects of the given type. Can be "item", "task", "file", "conversation", "profile" and "app" */
		ref_type?: 'item' | 'task' | 'file' | 'conversation' | 'profile' | 'app';
		/** The list of fields to search in. Can f.ex. be used to limit the search to the "title" field. */
		search_fields?: string;
	};
	'search.inApp': {
		app_id: number;
		/** The list of fields to search in. Can f.ex. be used to limit the search to the "title" field. */
		search_fields?: string;
		/** The text to search for */
		query?: string;
		/** (optional) The number of results to return; up to 20 results are returned in one call. */
		limit?: number;
		/** (optional) The rank of the first search result to return (default=0) */
		offset?: number;
		/** The type of objects to search for. Can be one of "item", "task", "conversation", "app", "status", "file" and "profile" */
		ref_type?:
			| 'item'
			| 'task'
			| 'conversation'
			| 'app'
			| 'status'
			| 'file'
			| 'profile';
	};
	'search.inAppV2': {
		app_id: number;
		/** True if the counts for each type of object should be returned. */
		counts?: boolean;
		/** True if the highlights for each result should be returned, false otherwise. */
		highlights?: boolean;
		/** The maximum number of results to return. */
		limit?: number;
		/** The offset into the results to return. */
		offset?: number;
		/** The text to search for. */
		query?: string;
		/** Restrict the search to objects of the given type. Can be "item", "task", "file", "conversation", "profile" and "app" */
		ref_type?: 'item' | 'task' | 'file' | 'conversation' | 'profile' | 'app';
		/** The list of fields to search in. Can f.ex. be used to limit the search to the "title" field. */
		search_fields?: string;
	};
	'search.inOrg': {
		org_id: number;
		/** The list of fields to search in. Can f.ex. be used to limit the search to the "title" field. */
		search_fields?: string;
		/** The text to search for */
		query?: string;
		/** (optional) The number of results to return; up to 20 results are returned in one call. */
		limit?: number;
		/** (optional) The rank of the first search result to return (default=0) */
		offset?: number;
		/** The type of objects to search for. Can be one of "item", "task", "conversation", "app", "status", "file" and "profile" */
		ref_type?:
			| 'item'
			| 'task'
			| 'conversation'
			| 'app'
			| 'status'
			| 'file'
			| 'profile';
	};
	'search.inOrgV2': {
		org_id: number;
		/** True if the counts for each type of object should be returned. */
		counts?: boolean;
		/** True if the highlights for each result should be returned, false otherwise. */
		highlights?: boolean;
		/** The maximum number of results to return. */
		limit?: number;
		/** The offset into the results to return. */
		offset?: number;
		/** The text to search for. */
		query?: string;
		/** Restrict the search to objects of the given type. Can be "item", "task", "file", "conversation", "profile" and "app" */
		ref_type?: 'item' | 'task' | 'file' | 'conversation' | 'profile' | 'app';
		/** The list of fields to search in. Can f.ex. be used to limit the search to the "title" field. */
		search_fields?: string;
	};
	'search.inSpace': {
		space_id: number;
		/** The list of fields to search in. Can f.ex. be used to limit the search to the "title" field. */
		search_fields?: string;
		/** The text to search for */
		query?: string;
		/** (optional) The number of results to return; up to 20 results are returned in one call. */
		limit?: number;
		/** (optional) The rank of the first search result to return (default=0) */
		offset?: number;
		/** The type of objects to search for. Can be one of "item", "task", "conversation", "app", "status", "file" and "profile" */
		ref_type?:
			| 'item'
			| 'task'
			| 'conversation'
			| 'app'
			| 'status'
			| 'file'
			| 'profile';
	};
	'search.inSpaceV2': {
		space_id: number;
		/** True if the counts for each type of object should be returned. */
		counts?: boolean;
		/** True if the highlights for each result should be returned, false otherwise. */
		highlights?: boolean;
		/** The maximum number of results to return. */
		limit?: number;
		/** The offset into the results to return. */
		offset?: number;
		/** The text to search for. */
		query?: string;
		/** Restrict the search to objects of the given type. Can be "item", "task", "file", "conversation", "profile" and "app" */
		ref_type?: 'item' | 'task' | 'file' | 'conversation' | 'profile' | 'app';
		/** The list of fields to search in. Can f.ex. be used to limit the search to the "title" field. */
		search_fields?: string;
	};
	'spaceMembers.acceptRequest': {
		space_id: number;
		space_member_request_id: number;
		body: Record<string, PodioJsonValue>;
	};
	'spaceMembers.add': {
		space_id: number;
		/** The role of the new users */
		role?: string;
		/** The personalized message to put in the invitation */
		message?: string;
		/** The list of users ids to invite */
		users?: Array<number>;
		/** The list of profile ids to invite to the space */
		profiles?: Array<number>;
		/** The list of mail addresses for new or existing Podio users */
		mails?: Array<string>;
		/** The external contacts to invite: for each linked account id, the list of its external contacts. */
		external_contacts?: Record<string, Array<Record<string, PodioJsonValue>>>;
		/** Set True to invite users as clients. */
		external_user_invite?: boolean;
		/** Optionally specify "item" to indicate invite to a specific item */
		context_ref_type?: string;
		/** Must be set to the item id if source_key is set */
		context_ref_id?: number;
		/** A optional custom string indicating where the user was when he/she invited the user(s). */
		invite_context?: PodioJsonValue;
	};
	'spaceMembers.countByType': {
		space_id: number;
	};
	'spaceMembers.end': {
		space_id: number;
		/** Comma-separated ids. */
		user_ids: string;
	};
	'spaceMembers.get': {
		space_id: number;
		user_id: number;
	};
	'spaceMembers.getV2': {
		space_id: number;
		user_id: number;
	};
	'spaceMembers.join': {
		space_id: number;
	};
	'spaceMembers.list': {
		space_id: number;
	};
	'spaceMembers.listByRole': {
		space_id: number;
		role: string;
	};
	'spaceMembers.listV2': {
		space_id: number;
		/** The maximum number of members to return */
		limit?: number;
		/** The type of members to return. Can be one of: employee external admin regular light guest */
		member_type?: string;
		/** The offset into the member list */
		offset?: number;
		/** Any search term to match. */
		query?: string;
	};
	'spaceMembers.request': {
		space_id: number;
		body: Record<string, PodioJsonValue>;
	};
	'spaceMembers.update': {
		space_id: number;
		/** Comma-separated ids. */
		user_ids: string;
		/** The new role that the users should have on the space */
		role?: string;
	};
	'spaces.archive': {
		space_id: number;
	};
	'spaces.create': {
		/** The id of the organization the space is in */
		org_id?: number;
		/** The privacy level of the space, either "open" or "closed", defaults to "closed" */
		privacy?: 'open' | 'closed';
		/** True if new employees should be joined automatically, false otherwise, defaults to false */
		auto_join?: boolean;
		/** The name of the space */
		name?: string;
		/** True if new apps should be announced with a status update, false otherwise */
		post_on_new_app?: boolean;
		/** True if new members should be announced with a status update, false otherwise */
		post_on_new_member?: boolean;
	};
	'spaces.delete': {
		space_id: number;
	};
	'spaces.get': {
		space_id: number;
	};
	'spaces.getAvailableSeats': {
		space_id: number;
	};
	'spaces.getByOrgAndUrlLabel': {
		org_id: number;
		url_label: string;
	};
	'spaces.getByUrl': {
		/** The org of the slug to search for */
		org_slug?: string;
		/** The slug of the url to search for */
		space_slug?: string;
		/** The full URL of the space. The URL does not have to be truncated to the space root, it can be the full URL of the resource. */
		url?: string;
	};
	'spaces.listAvailable': {
		org_id: number;
	};
	'spaces.listByOrg': {
		org_id: number;
	};
	'spaces.listTop': {
		/** The max number of spaces to be returned */
		limit?: number;
	};
	'spaces.restore': {
		space_id: number;
	};
	'spaces.update': {
		space_id: number;
		/** The name of the space */
		name?: string;
		/** The privacy level of the space, either "open" or "closed", defaults to "closed" */
		privacy?: 'open' | 'closed';
		/** True if new employees should be joined automatically, false otherwise, defaults to false */
		auto_join?: boolean;
		/** The new URL label, if any changes */
		url_label?: string;
		/** True if new apps should be announced with a status update, false otherwise */
		post_on_new_app?: boolean;
		/** True if new members should be announced with a status update, false otherwise */
		post_on_new_member?: boolean;
	};
	'statuses.create': {
		space_id: number;
		/** True if any mentioned user should be automatically invited to the workspace if the user does not have access to the object and access cannot be granted to the object. */
		alert_invite?: boolean;
		/** The actual status message */
		value?: PodioJsonValue;
		/** [OPTIONAL] Temporary files that have been uploaded and should be attached to this item */
		file_ids?: Array<number>;
		/** [OPTIONAL] The id of an embedded link that has been created with the Add an mebed operation in the Embed area */
		embed_id?: number;
		/** The url to be attached */
		embed_url?: string;
		/** "Any question to be attached */
		question?: {
			/** The text of the question */
			text?: string;
			/** The list of answer options as strings */
			options?: Array<string>;
		};
	};
	'statuses.delete': {
		status_id: number;
	};
	'statuses.get': {
		status_id: number;
	};
	'statuses.update': {
		status_id: number;
		/** The updated status message */
		value?: PodioJsonValue;
		/** [OPTIONAL] Temporary files that have been uploaded and should be attached to this item */
		file_ids?: Array<number>;
		/** The id of an embedded link that has been created with the Add an mebed operation in the Embed area (if omitted any existing link will be removed) */
		embed_id?: number;
		/** The url to be attached */
		embed_url?: string;
	};
	'stream.filterApp': {
		app_id: number;
		/** The id of a view or name of a standard view. "default" can be used for the default view and 0 can be used for the last used view */
		view_id?: number;
		/** The filters to apply, see the View area for all the options */
		filters?: PodioJsonValue;
		/** The offset into the list */
		offset?: number;
		/** The limit of the returned list */
		limit?: number;
	};
	'stream.getApp': {
		app_id: number;
		/** How many objects should be returned. */
		limit?: number;
		/** How far should the objects be offset */
		offset?: number;
	};
	'stream.getAppV3': {
		app_id: number;
		/** The types of events to include in the returned activity groups. */
		groups_event_types?: string;
		groups_limit?: number;
		/** Maximum number of groups returned */
		limit?: number;
		/** Index of first returned group */
		offset?: number;
	};
	'stream.getGlobal': {
		/** How many objects should be returned. */
		limit?: number;
		/** How far should the objects be offset */
		offset?: number;
	};
	'stream.getGlobalV3': {
		/** The types of events to include in the returned activity groups. */
		groups_event_types?: string;
		groups_limit?: number;
		/** Maximum number of groups returned */
		limit?: number;
		/** Index of first returned group */
		offset?: number;
	};
	'stream.getObject': {
		ref_type: string;
		ref_id: number;
	};
	'stream.getObjectEventGroup': {
		ref_type: string;
		ref_id: number;
		event_id: number;
		/** Only return these groups/events. By default do not filter groups by type. Filtered groups has all attributes of non-filtered group (eg same group_id). If the group has no events with the given types, the group will not be returned at all. Possible values are: comment file rating creation update… */
		event_types?: string;
	};
	'stream.getObjectEventGroupByReference': {
		ref_type: string;
		ref_id: number;
		data_ref_type: string;
		data_ref_id: number;
		/** Only return these groups/events. By default do not filter groups by type. Filtered groups has all attributes of non-filtered group (eg same group_id). If the group has no events with the given types, the group will not be returned at all. Possible values are: comment file rating creation update… */
		event_types?: string;
	};
	'stream.getObjectV3': {
		ref_type: string;
		ref_id: number;
		/** The types of events to include in the returned activity groups. */
		groups_event_types?: string;
		groups_limit?: number;
	};
	'stream.getOrg': {
		org_id: number;
		/** How many objects should be returned. */
		limit?: number;
		/** How far should the objects be offset */
		offset?: number;
	};
	'stream.getOrgV3': {
		org_id: number;
		/** The types of events to include in the returned activity groups. */
		groups_event_types?: string;
		groups_limit?: number;
		/** Maximum number of groups returned */
		limit?: number;
		/** Index of first returned group */
		offset?: number;
	};
	'stream.getSpace': {
		space_id: number;
		/** How many objects should be returned. */
		limit?: number;
		/** How far should the objects be offset */
		offset?: number;
	};
	'stream.getSpaceV3': {
		space_id: number;
		/** The types of events to include in the returned activity groups. */
		groups_event_types?: string;
		groups_limit?: number;
	};
	'stream.getUser': {
		user_id: number;
		/** How many objects should be returned. */
		limit?: number;
		/** How far should the objects be offset */
		offset?: number;
	};
	'stream.getUserV3': {
		user_id: number;
		/** The types of events to include in the returned activity groups. */
		groups_event_types?: string;
		groups_limit?: number;
		/** Maximum number of groups returned */
		limit?: number;
		/** Index of first returned group */
		offset?: number;
	};
	'stream.listObjectEventGroups': {
		ref_type: string;
		ref_id: number;
		/** Only return these groups/events. By default do not filter groups by type. Filtered groups has all attributes of non-filtered group (eg same group_id). If the group has no events with the given types, the group will not be returned at all. Possible values are: comment file rating creation update… */
		event_types?: string;
		/** The id of the first group to return */
		from_groupd_id?: number;
		/** The maximum number of groups to return. */
		limit?: number;
		/** The offset into the groups to be returned */
		offset?: number;
		/** The id of the last group to return */
		to_group_id?: number;
	};
	'subscriptions.get': {
		subscription_id: number;
	};
	'subscriptions.getByReference': {
		ref_type: string;
		ref_id: number;
	};
	'subscriptions.listInactive': Record<string, never>;
	'subscriptions.subscribe': {
		ref_type: string;
		ref_id: number;
	};
	'subscriptions.unsubscribe': {
		subscription_id: number;
	};
	'subscriptions.unsubscribeByReference': {
		ref_type: string;
		ref_id: number;
	};
	'tags.create': {
		ref_type: string;
		ref_id: number;
		/** The tag texts. */
		body: Array<string>;
	};
	'tags.listByApp': {
		app_id: number;
		/** The maximum number of tags to return */
		limit?: number;
		/** The tag to search for */
		text?: string;
	};
	'tags.listByOrg': {
		org_id: number;
		/** The maximum number of tags to return */
		limit?: number;
		/** The tag to search for */
		text?: string;
	};
	'tags.listBySpace': {
		space_id: number;
		/** The maximum number of tags to return */
		limit?: number;
		/** The tag to search for */
		text?: string;
	};
	'tags.listTopByApp': {
		app_id: number;
		/** The maximum number of tags to return */
		limit?: number;
		/** The tag to search for */
		text?: string;
	};
	'tags.remove': {
		ref_type: string;
		ref_id: number;
		/** The tag to search for */
		text?: string;
	};
	'tags.searchApp': {
		app_id: number;
		/** The tag to search for */
		text?: string;
	};
	'tags.searchOrg': {
		org_id: number;
		/** The tag to search for */
		text?: string;
	};
	'tags.searchSpace': {
		space_id: number;
		/** The tag to search for */
		text?: string;
	};
	'tags.update': {
		ref_type: string;
		ref_id: number;
		/** The tag texts. */
		body: Array<string>;
	};
	'tasks.assign': {
		task_id: number;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The contact responsible (user_id), or null if no one should be responsible */
		responsible?: PodioJsonValue;
	};
	'tasks.complete': {
		task_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
	};
	'tasks.countByReference': {
		ref_type: string;
		ref_id: number;
	};
	'tasks.create': {
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The text of the task */
		text?: string;
		/** The description of the task (optional) */
		description?: string;
		/** True if the task should be private, false otherwise */
		private?: boolean;
		/** The due date of the task, if any (in local time) */
		due_date?: string;
		/** The due time of the task, if any (in local time) */
		due_time?: string;
		/** The due date and time of the task, if any (in UTC) */
		due_on?: string;
		/** Optional ref type to which the task is attached to */
		ref_type?: string;
		/** Optional ref id to which the task is attached to */
		ref_id?: number;
		/** The contact(s) responsible for the task, identified by either: An integer (user_id) A {"type": contact identifier type, "id": contact identifier value} object A list of integers and/or contact identifier objects (with 5 supported contact identifier types: "user", "profile", "mail", "space",… */
		responsible?: PodioJsonValue;
		/** The list of files to attach to this task */
		file_ids?: Array<number>;
		/** The list of labels in text form */
		labels?: Array<string>;
		/** The list labels in id form */
		label_ids?: Array<number>;
		/** Optional reminder on this task */
		reminder?: {
			/** Minutes (integer) to remind before the due date */
			remind_delta?: number;
		};
		/** The recurrence for the task, if any */
		recurrence?: {
			/** The name of the recurrence, "weekly", "monthly" or "yearly" */
			name?: string;
			/** The configuration for the recurrence, depends on the type */
			config?: {
				/** List of weekdays ("monday", "tuesday", etc) (for "weekly") */
				days?: Array<
					| 'monday'
					| 'tuesday'
					| 'wednesday'
					| 'thursday'
					| 'friday'
					| 'saturday'
					| 'sunday'
				>;
				/** When to repeat, "day_of_week" or "day_of_month" (for "monthly") */
				repeat_on?: string;
			};
			/** The step size, 1 or more */
			step?: number;
			/** The latest date the recurrence should take place */
			until?: string;
		};
		/** Any external id for the task, if from another system */
		external_id?: string;
	};
	'tasks.createLabel': {
		/** The name of the new label */
		text?: string;
		/** The color of the label in hex format (xxxxxx) */
		color?: string;
	};
	'tasks.createWithReference': {
		ref_type: string;
		ref_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The text of the task */
		text?: string;
		/** The description of the task (optional) */
		description?: string;
		/** True if the task should be private, false otherwise */
		private?: boolean;
		/** The due date of the task, if any (in local time) */
		due_date?: string;
		/** The due time of the task, if any (in local time) */
		due_time?: string;
		/** The due date and time of the task, if any (in UTC) */
		due_on?: string;
		/** The contact(s) responsible for the task, identified by either: An integer (user_id) A {"type": contact identifier type, "id": contact identifier value} object A list of integers and/or contact identifier objects (with 5 supported contact identifier types: "user", "profile", "mail", "space",… */
		responsible?: PodioJsonValue;
		/** The list of files to attach to this task */
		file_ids?: Array<number>;
		/** The list of labels in text form */
		labels?: Array<string>;
		/** The list labels in id form */
		label_ids?: Array<number>;
		/** Optional reminder on this task */
		reminder?: {
			/** Minutes (integer) to remind before the due date */
			remind_delta?: number;
		};
		/** The recurrence for the task, if any */
		recurrence?: {
			/** The name of the recurrence, "weekly", "monthly" or "yearly" */
			name?: string;
			/** The configuration for the recurrence, depends on the type */
			config?: {
				/** List of weekdays ("monday", "tuesday", etc) (for "weekly") */
				days?: Array<
					| 'monday'
					| 'tuesday'
					| 'wednesday'
					| 'thursday'
					| 'friday'
					| 'saturday'
					| 'sunday'
				>;
				/** When to repeat, "day_of_week" or "day_of_month" (for "monthly") */
				repeat_on?: string;
			};
			/** The step size, 1 or more */
			step?: number;
			/** The latest date the recurrence should take place */
			until?: string;
		};
		/** Any external id for the task, if from another system */
		external_id?: string;
	};
	'tasks.delete': {
		task_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
	};
	'tasks.deleteLabel': {
		label_id: number;
	};
	'tasks.get': {
		task_id: number;
	};
	'tasks.getOrgSummary': {
		org_id: number;
		/** The maximum number of tasks to return in each group */
		limit?: number;
	};
	'tasks.getPersonalSummary': {
		/** The maximum number of tasks to return in each group */
		limit?: number;
	};
	'tasks.getReferenceSummary': {
		ref_type: string;
		ref_id: number;
		/** The maximum number of tasks to return in each group */
		limit?: number;
	};
	'tasks.getSpaceSummary': {
		space_id: number;
		/** The maximum number of tasks to return in each group */
		limit?: number;
	};
	'tasks.getSummary': {
		/** The maximum number of tasks to return in each group */
		limit?: number;
	};
	'tasks.getTotals': {
		/** An optional list space ids separated by semi-colon, which will limit the totals to the given spaces. */
		space?: string;
	};
	'tasks.getTotalsByTime': {
		time: string;
		/** Get only tasks for the given space */
		space_id?: number;
	};
	'tasks.incomplete': {
		task_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
	};
	'tasks.list': {
		app?: string;
		/** True to only return completed tasks, False to return open tasks. */
		completed?: boolean;
		/** The entities that completed the task. See auth objects on the filtering area for details. */
		completed_by?: string;
		/** The from and to date the task should be completed between. Format: "YYYY-MM-DD-YYYY-MM-DD". Example for all tasks completed in Jun 2017: "2017-06-01-2017-06-30" */
		completed_on?: string;
		/** The entities that created the task. See auth objects on the filtering area for details. */
		created_by?: string;
		/** The from and to date the task should be created between. Format: "YYYY-MM-DD-YYYY-MM-DD". */
		created_on?: string;
		/** The id of the client the task was created via. */
		created_via?: string;
		/** The from and to date the task should be due between. Format: "YYYY-MM-DD-YYYY-MM-DD". */
		due_date?: string;
		/** The external id of the task */
		external_id?: string;
		/** True if there should be files on the task, False if there should be no files on the task, leave out for no restriction. */
		files?: boolean;
		/** The grouping to use. Valid options are "due_date", "created_by", "responsible", "app", "space" and "org". */
		grouping?: string;
		/** The id of the a required label on the tasks. */
		label?: string;
		/** The maximum number of tasks to return */
		limit?: number;
		/** The offset into the tasks to return */
		offset?: number;
		/** The ids of the orgs the tasks are related to. */
		org?: string;
		/** True to only return tasks the active user has assigned to someone else, false to only return tasks that the active user has not assigned to someone else. */
		reassigned?: boolean;
		/** The list of references on the form "type:id" separated by semi-colon. */
		reference?: string;
		/** The user ids that are responsible for the task. See the filtering area for details. */
		responsible?: string;
		/** The sort order of the tasks returned. Either "created_on", "completed_on" or "rank". */
		sort_by?: 'created_on' | 'completed_on' | 'rank';
		/** True if tasks should be sorted descending, false otherwise */
		sort_desc?: boolean;
		/** The ids of the spaces the tasks are related to. */
		space?: string;
		/** The level of information to return. Setting to "full" will return the full task as specific on the get task operation. */
		view?: string;
	};
	'tasks.listByReference': {
		ref_type: string;
		ref_id: number;
	};
	'tasks.listLabels': Record<string, never>;
	'tasks.rank': {
		task_id: number;
		/** The other task the updated task has to be after */
		after?: string;
		/** The task the the updated task has to be before */
		before?: string;
	};
	'tasks.removeReference': {
		task_id: number;
	};
	'tasks.update': {
		task_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The updated text (title) for the task */
		text?: string;
		/** The updated description for the task */
		description?: string;
		/** The new due date for the task (in users timezone) */
		due_date?: string;
		/** The new due time for the task (in users timezone) */
		due_time?: string;
		/** The user id of the responsible user */
		responsible?: PodioJsonValue;
		/** True if the task is private, False otherwise */
		private?: boolean;
		/** The reference type for the task */
		ref_type?: string;
		/** The reference id for the task */
		ref_id?: number;
		/** Boolean indicating if the task has been marked as completed / not completed */
		completed?: boolean;
		/** The labels for the task. Either a list of label ids or label texts */
		labels?: Array<number | string>;
		/** The list of files that should be attached to the task */
		file_ids?: Array<number>;
		/** Optional reminder on this task */
		reminder?: {
			/** Minutes (integer) to remind before the due date. If the value is empty, the existing reminder is deleted. */
			remind_delta?: number;
		};
	};
	'tasks.updateDescription': {
		task_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The new description of the task */
		description?: string;
	};
	'tasks.updateDue': {
		task_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The date and time the task is due (in UTC) */
		due_on?: string;
		/** The date the task is due (in local time) */
		due_date?: string;
		/** The time the task is due (in local time) */
		due_time?: string;
	};
	'tasks.updateLabel': {
		label_id: number;
		/** The name of the new label */
		text?: string;
		/** The color of the label in hex format (xxxxxx) */
		color?: string;
	};
	'tasks.updateLabels': {
		task_id: number;
		/** The labels, by id or by text. */
		body: Array<number | string>;
	};
	'tasks.updatePrivate': {
		task_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** True if the task should be private, false otherwise */
		private?: boolean;
	};
	'tasks.updateReference': {
		task_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The type of reference */
		ref_type?: string;
		/** The id of the reference */
		ref_id?: number;
	};
	'tasks.updateText': {
		task_id: number;
		/** True if hooks should be executed for the change, false otherwise. */
		hook?: boolean;
		/** If set to true, the object will not be bumped up in the stream and notifications will not be generated. */
		silent?: boolean;
		/** The new text of the task */
		text?: string;
	};
	'users.deleteProperty': {
		name: string;
	};
	'users.get': Record<string, never>;
	'users.getNotificationSetting': {
		client_type: string;
		notification_type: string;
	};
	'users.getNotificationSettings': {
		client_type: string;
	};
	'users.getProfile': Record<string, never>;
	'users.getProfileField': {
		key: string;
	};
	'users.getProperty': {
		name: string;
	};
	'users.getStatus': Record<string, never>;
	'users.setProperties': {
		/** The properties to set: each key is a property name, each value the JSON object stored under it. */
		body: Record<string, PodioJsonValue>;
	};
	'users.setProperty': {
		name: string;
		/** The JSON object to store as the property value. */
		body: Record<string, PodioJsonValue>;
	};
	'users.updateNotificationSetting': {
		client_type: string;
		notification_type: string;
		/** True if the notifications should be enabled, false otherwise */
		value?: boolean;
	};
	'users.updateNotificationSettings': {
		client_type: string;
		body: Record<string, PodioJsonValue>;
	};
	'users.updateProfile': {
		/** The profile fields to change, by name (see contacts.createSpaceContact for the fields), plus app_store_about, app_store_organization, app_store_location, app_store_title and app_store_url. A field takes one value or a list. */
		body: Record<string, PodioJsonValue>;
	};
	'users.updateProfileField': {
		key: string;
		/** The new value for the profile field. */
		value?: PodioJsonValue;
	};
	'views.create': {
		app_id: number;
		/** The name of the new view */
		name?: string;
		/** True if the view is private to the creator, otherwise it is public (defaults to false) */
		private?: boolean;
		/** How the sorting should be, see the area for details */
		sort_by?: string;
		/** True if sorting should be descending, false otherwise */
		sort_desc?: boolean;
		/** The filters on the view */
		filters?: Array<{
			/** The key of the filter, either a field id or special types like "created_by", "last_edit_by" */
			key?: string;
			/** The value(s) to be used for filtering, depends on the type of field. See the area for details. */
			values?: PodioJsonValue;
		}>;
		/** The layout used, see the app area for details */
		layout?: string;
		/** Any specific settings for fields */
		fields?: Record<string, PodioJsonValue>;
		/** grouping configuration, otherwise null */
		grouping?: {
			/** "field" or "revision" (grouping by an app field or by created_by | created_on | tags) */
			type?: string;
			/** Field_id in case of "field" type, "created_by", "created_on" or "tags" in case of "revision" */
			value?: PodioJsonValue;
			/** Interval granularity for date related groupings (date or calculation fields or created_on). "date", "weekday", "week", "month" or "year" */
			sub_value?: PodioJsonValue;
		};
	};
	'views.delete': {
		view_id: number;
	};
	'views.get': {
		app_id: number;
		view_id_or_name: string;
	};
	'views.list': {
		app_id: number;
		/** True if standard views should be included, false otherwise */
		include_standard_views?: boolean;
	};
	'views.makeDefault': {
		view_id: number;
	};
	'views.update': {
		view_id: number;
		/** The name of the new view */
		name?: string;
		/** True if the view is private to the creator, otherwise it is public (defaults to false) */
		private?: boolean;
		/** How the sorting should be, see the area for details */
		sort_by?: string;
		/** True if sorting should be descending, false otherwise */
		sort_desc?: boolean;
		/** The filters on the view */
		filters?: Array<{
			/** The key of the filter, either a field id or special types like "created_by", "last_edit_by" */
			key?: string;
			/** The value(s) to be used for filtering, depends on the type of field. See the area for details. */
			values?: PodioJsonValue;
		}>;
		/** The layout used, see the app area for details */
		layout?: string;
		/** Any specific settings for fields */
		fields?: Record<string, PodioJsonValue>;
		/** grouping configuration, otherwise null */
		grouping?: {
			/** "field" or "revision" (grouping by an app field or by created_by | created_on | tags) */
			type?: string;
			/** Field_id in case of "field" type, "created_by", "created_on" or "tags" in case of "revision" */
			value?: PodioJsonValue;
			/** Interval granularity for date related groupings (date or calculation fields or created_on). "date", "weekday", "week", "month" or "year" */
			sub_value?: PodioJsonValue;
		};
	};
	'views.updateLast': {
		app_id: number;
		/** How the sorting should be, see the area for details */
		sort_by?: string;
		/** True if sorting should be descending, false otherwise */
		sort_desc?: boolean;
		/** The filters on the view */
		filters?: Array<{
			/** The key of the filter, either a field id or special types like "created_by", "last_edit_by" */
			key?: string;
			/** The value(s) to be used for filtering, depends on the type of field. See the area for details. */
			values?: PodioJsonValue;
		}>;
		/** The layout used, see the app area for details */
		layout?: string;
		/** Any specific settings for fields */
		fields?: Record<string, PodioJsonValue>;
	};
	'votings.create': {
		app_id: number;
		/** One voting (`{ "kind": "fivestar", "question": "..." }`, kinds fivestar, answer, rating, ...) or a list of them. */
		body: PodioJsonValue;
	};
	'votings.createAnswer': {
		voting_id: number;
		/** "A text answer" */
		text?: string;
	};
	'votings.delete': {
		voting_id: number;
	};
	'votings.deleteAnswer': {
		answer_id: number;
	};
	'votings.get': {
		/** ID of voting object. */
		voting_id: number;
	};
	'votings.getItemResult': {
		item_id: number;
		voting_id: number;
		/** Maximum number of users returned when https://podio.com/podio/api/apps/models/items/72 is returned. Default is 23 which is one more than displayed first page in www interface. */
		max_voters?: number;
	};
	'votings.list': {
		app_id: number;
	};
	'votings.listItemResults': {
		item_id: number;
		/** Maximum number of users returned when https://podio.com/podio/api/apps/models/items/72 is returned. Default is 23 which is one more than displayed first page in www interface. */
		max_voters?: number;
	};
	'votings.listVoters': {
		item_id: number;
		voting_id: number;
		/** Value of voting, for fivestar - integer 1-5, for answer type voting id of voting. */
		value?: string;
	};
	'votings.reorder': {
		app_id: number;
		/** The voting ids in the new order. */
		body: Array<number>;
	};
	'votings.reorderAnswers': {
		voting_id: number;
		/** The answer ids in the new order. */
		body: Array<number>;
	};
	'votings.unvote': {
		item_id: number;
		voting_id: number;
	};
	'votings.update': {
		voting_id: number;
		/** "Other voting question" */
		question?: PodioJsonValue;
	};
	'votings.updateAnswer': {
		answer_id: number;
		/** "A new text answer" */
		text?: string;
	};
	'votings.updateMany': {
		app_id: number;
		/** The votings to update. */
		body: Array<Record<string, PodioJsonValue>>;
	};
	'votings.vote': {
		item_id: number;
		voting_id: number;
		/** The rating, for a rating or fivestar voting. */
		rating?: number;
		/** The answer voted for, for an answer voting. */
		answer_id?: number;
	};
	'widgets.clone': {
		widget_id: number;
		/** The type of the new position, either "user" or "space" */
		type?: 'user' | 'space';
		/** The id of the new position. */
		id?: PodioJsonValue;
	};
	'widgets.create': {
		ref_type: string;
		ref_id: number;
		/** The type of widget, see the area for possible values */
		type?: string;
		/** The title of the widget */
		title?: string;
		/** The configuration, depends on the types. See the area for details */
		config?: PodioJsonValue;
	};
	'widgets.delete': {
		widget_id: number;
	};
	'widgets.get': {
		widget_id: number;
	};
	'widgets.list': {
		ref_type: string;
		ref_id: number;
	};
	'widgets.update': {
		widget_id: number;
		/** The new title of the widget */
		title?: string;
		/** The new configuration, see the area for possible options */
		config?: PodioJsonValue;
	};
	'widgets.updateOrder': {
		ref_type: string;
		ref_id: number;
		/** Every widget id on the reference, in the new order. */
		body: Array<number>;
	};
};

export type PodioOperationOutputs = {
	'actions.get': Record<string, PodioJsonValue>;
	'appMarket.getShare': Record<string, PodioJsonValue>;
	'appMarket.getShareByReference': Array<PodioJsonValue>;
	'appMarket.install': Record<string, PodioJsonValue>;
	'appMarket.listCategories': Record<string, PodioJsonValue>;
	'appMarket.listOrgsWithPrivateShares': Array<PodioJsonValue>;
	'appMarket.listOwnShares': Record<string, PodioJsonValue>;
	'appMarket.listRecommendedShares': Record<string, PodioJsonValue>;
	'appMarket.listSharesByAuthor': Record<string, PodioJsonValue>;
	'appMarket.listSharesByCategory': Record<string, PodioJsonValue>;
	'appMarket.listTopShares': Record<string, PodioJsonValue>;
	'appMarket.share': Record<string, PodioJsonValue>;
	'appMarket.unshare':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'appMarket.updateShare':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'apps.activate':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'apps.addField': Record<string, PodioJsonValue>;
	'apps.create': Record<string, PodioJsonValue>;
	'apps.deactivate':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'apps.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'apps.deleteField': Record<string, PodioJsonValue>;
	'apps.get': PodioJsonValue;
	'apps.getByLabels': PodioJsonValue;
	'apps.getByUrlLabel': PodioJsonValue;
	'apps.getDependencies': Record<string, PodioJsonValue>;
	'apps.getField': Record<string, PodioJsonValue>;
	'apps.getInverseDependencies': Record<string, PodioJsonValue>;
	'apps.getSpaceDependencies': Record<string, PodioJsonValue>;
	'apps.install': Record<string, PodioJsonValue>;
	'apps.list': Array<PodioJsonValue>;
	'apps.listBySpace': Array<PodioJsonValue>;
	'apps.listFeatures': Array<PodioJsonValue>;
	'apps.listTop': Array<PodioJsonValue>;
	'apps.listTopForOrg': PodioJsonValue;
	'apps.searchIcons': Array<PodioJsonValue>;
	'apps.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'apps.updateDescription':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'apps.updateField':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'apps.updateOrder':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'apps.updateUsage':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'apps.updateV2': PodioJsonValue;
	'batches.get': Record<string, PodioJsonValue>;
	'batches.list': Array<PodioJsonValue>;
	'batches.listRunning': PodioJsonValue;
	'calendar.filterApp': PodioJsonValue;
	'calendar.getApp': Array<PodioJsonValue>;
	'calendar.getAppIcal': {
		/** The response body as text. */
		text: string;
		/** The content type Podio answered with. */
		contentType: string | null;
	};
	'calendar.getExport': Record<string, PodioJsonValue>;
	'calendar.getExportByReference': Record<string, PodioJsonValue>;
	'calendar.getGlobal': Array<PodioJsonValue>;
	'calendar.getGlobalIcal': {
		/** The response body as text. */
		text: string;
		/** The content type Podio answered with. */
		contentType: string | null;
	};
	'calendar.getItemFieldIcal': {
		/** The response body as text. */
		text: string;
		/** The content type Podio answered with. */
		contentType: string | null;
	};
	'calendar.getLinkedAccount': Array<PodioJsonValue>;
	'calendar.getPersonalSummary': PodioJsonValue;
	'calendar.getSpace': Array<PodioJsonValue>;
	'calendar.getSpaceIcal': {
		/** The response body as text. */
		text: string;
		/** The content type Podio answered with. */
		contentType: string | null;
	};
	'calendar.getSpaceSummary': PodioJsonValue;
	'calendar.getSummary': Record<string, PodioJsonValue>;
	'calendar.getTaskIcal': {
		/** The response body as text. */
		text: string;
		/** The content type Podio answered with. */
		contentType: string | null;
	};
	'calendar.listExports': Array<PodioJsonValue>;
	'calendar.listExportsByReference': PodioJsonValue;
	'calendar.moveExternalEvent':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'calendar.updateEvent': PodioJsonValue;
	'calendar.updateExternalEventDuration':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'comments.create': Record<string, PodioJsonValue>;
	'comments.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'comments.get': Record<string, PodioJsonValue>;
	'comments.list': Array<PodioJsonValue>;
	'comments.listRevisions':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'comments.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.createSpaceContact': Record<string, PodioJsonValue>;
	'contacts.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.get': Record<string, PodioJsonValue>;
	'contacts.getLinkedAccountContact': Record<string, PodioJsonValue>;
	'contacts.getSpaceTotals': Record<string, PodioJsonValue>;
	'contacts.getTotals': Record<string, PodioJsonValue>;
	'contacts.getTotalsV3': Record<string, PodioJsonValue>;
	'contacts.getUser': Record<string, PodioJsonValue>;
	'contacts.getUserField': Array<PodioJsonValue>;
	'contacts.getVcard': {
		/** The response body as text. */
		text: string;
		/** The content type Podio answered with. */
		contentType: string | null;
	};
	'contacts.list': Array<PodioJsonValue>;
	'contacts.listByApp': Array<PodioJsonValue>;
	'contacts.listByOrg': Array<PodioJsonValue>;
	'contacts.listBySpace': Array<PodioJsonValue>;
	'contacts.listLinkedAccountContacts': Array<PodioJsonValue>;
	'contacts.listSkills':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'contacts.updateField':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.addParticipants':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.addParticipantsV2':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.countFlagged': Record<string, PodioJsonValue>;
	'conversations.create': Record<string, PodioJsonValue>;
	'conversations.createOnObject': Record<string, PodioJsonValue>;
	'conversations.createV2': Record<string, PodioJsonValue>;
	'conversations.get': Record<string, PodioJsonValue>;
	'conversations.getDirect':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.getEvent':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.leave':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.list': Array<PodioJsonValue>;
	'conversations.listEvents':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.listFlagged':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.listOnObject': Array<PodioJsonValue>;
	'conversations.markAllRead':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.markRead':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.markUnread':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.reply': Record<string, PodioJsonValue>;
	'conversations.replyV2':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.search': Array<PodioJsonValue>;
	'conversations.star':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.unstar':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'devices.installApp': Record<string, PodioJsonValue>;
	'email.exportContactForReference':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'email.exportGlobalContact':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'email.getAppConfig': Record<string, PodioJsonValue>;
	'email.getContactForReference': Record<string, PodioJsonValue>;
	'email.getContactForReferenceVcard': {
		/** The response body as text. */
		text: string;
		/** The content type Podio answered with. */
		contentType: string | null;
	};
	'email.getGlobalContact': Record<string, PodioJsonValue>;
	'email.getGlobalContactVcard': {
		/** The response body as text. */
		text: string;
		/** The content type Podio answered with. */
		contentType: string | null;
	};
	'email.getGroups': Record<string, PodioJsonValue>;
	'email.updateAppConfig':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'email.updateGroups':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'embeds.create': Record<string, PodioJsonValue>;
	'files.attach':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'files.copy': Record<string, PodioJsonValue>;
	'files.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'files.download': FileOutput;
	'files.get': Record<string, PodioJsonValue>;
	'files.list': Array<PodioJsonValue>;
	'files.listByApp': Array<PodioJsonValue>;
	'files.listBySpace': Array<PodioJsonValue>;
	'files.listLatestBySpace': Array<PodioJsonValue>;
	'files.listLinkedAccount': Array<PodioJsonValue>;
	'files.replace': {
		/** Podio accepted the call; it answered with no body. */
		success: true;
	};
	'files.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'files.upload':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'files.uploadLinkedAccount':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'flows.create':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'flows.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'flows.get':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'flows.getContext': Record<string, PodioJsonValue>;
	'flows.list':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'flows.listAttributes': Array<PodioJsonValue>;
	'flows.listEffectAttributes': Array<PodioJsonValue>;
	'flows.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'forms.activate':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'forms.create': Record<string, PodioJsonValue>;
	'forms.deactivate':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'forms.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'forms.get': Record<string, PodioJsonValue>;
	'forms.list': Array<PodioJsonValue>;
	'forms.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'friends.remove':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'grants.count': Record<string, PodioJsonValue>;
	'grants.create': Record<string, PodioJsonValue>;
	'grants.getOwn': Record<string, PodioJsonValue>;
	'grants.list': Array<PodioJsonValue>;
	'grants.listOwnOnOrg': Array<PodioJsonValue>;
	'grants.listToUserOnSpace': Array<PodioJsonValue>;
	'grants.remove':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'grants.removeAll':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'grants.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'hooks.create': Record<string, PodioJsonValue>;
	'hooks.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'hooks.list': Array<PodioJsonValue>;
	'hooks.requestVerification':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'hooks.validateVerification':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'importer.getInfo': Record<string, PodioJsonValue>;
	'importer.importItems': Record<string, PodioJsonValue>;
	'importer.importSpaceContacts':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'importer.preview': Record<string, PodioJsonValue>;
	'integrations.create': Record<string, PodioJsonValue>;
	'integrations.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'integrations.get': Record<string, PodioJsonValue>;
	'integrations.listFields': Array<PodioJsonValue>;
	'integrations.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'integrations.updateMapping':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'items.calculate': Record<string, PodioJsonValue>;
	'items.clone': Record<string, PodioJsonValue>;
	'items.count': Record<string, PodioJsonValue>;
	'items.create': Record<string, PodioJsonValue>;
	'items.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'items.deleteMany': Record<string, PodioJsonValue>;
	'items.deleteReference':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'items.export': Record<string, PodioJsonValue>;
	'items.exportXlsx': FileOutput;
	'items.filter': Record<string, PodioJsonValue>;
	'items.filterByView': PodioJsonValue;
	'items.findReferenceable': Array<PodioJsonValue>;
	'items.get': Record<string, PodioJsonValue>;
	'items.getAppValues': Record<string, PodioJsonValue>;
	'items.getByAppItemId': PodioJsonValue;
	'items.getByExternalId': PodioJsonValue;
	'items.getClone':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'items.getFieldRange': Record<string, PodioJsonValue>;
	'items.getFieldValues': Array<PodioJsonValue>;
	'items.getFieldValuesV2': Record<string, PodioJsonValue>;
	'items.getMeetingUrl': Record<string, PodioJsonValue>;
	'items.getRecalcStatus': Record<string, PodioJsonValue>;
	'items.getReferencePreview': PodioJsonValue;
	'items.getRevision': Record<string, PodioJsonValue>;
	'items.getRevisionDiff': Array<PodioJsonValue>;
	'items.getTopFieldValues': Array<PodioJsonValue>;
	'items.getValues': Array<PodioJsonValue>;
	'items.getValuesV2':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'items.listReferences': Array<PodioJsonValue>;
	'items.listReferencesByField': Array<PodioJsonValue>;
	'items.listRevisions': Array<PodioJsonValue>;
	'items.rearrange': PodioJsonValue;
	'items.revertRevision': Record<string, PodioJsonValue>;
	'items.revertToRevision': Record<string, PodioJsonValue>;
	'items.setParticipation':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'items.update': Record<string, PodioJsonValue>;
	'items.updateFieldValues': Record<string, PodioJsonValue>;
	'items.updateValues': Record<string, PodioJsonValue>;
	'layouts.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'layouts.get': Record<string, PodioJsonValue>;
	'layouts.getDefault': Record<string, PodioJsonValue>;
	'layouts.getItemBadge':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'layouts.update': PodioJsonValue;
	'linkedAccounts.list': Array<PodioJsonValue>;
	'notifications.countNew': Record<string, PodioJsonValue>;
	'notifications.get': PodioJsonValue;
	'notifications.getSettings': Record<string, PodioJsonValue>;
	'notifications.list': Array<PodioJsonValue>;
	'notifications.markAllViewed':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'notifications.markUnviewed': PodioJsonValue;
	'notifications.markUnviewedByReference':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'notifications.markViewed':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'notifications.markViewedByReference':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'notifications.star':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'notifications.unstar':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'notifications.updateSettings':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'oauth.getScope': PodioJsonValue;
	'orgs.create': Record<string, PodioJsonValue>;
	'orgs.createAppStoreProfile': Record<string, PodioJsonValue>;
	'orgs.deleteAppStoreProfile':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'orgs.deleteMemberRole':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'orgs.endMembership':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'orgs.get': Record<string, PodioJsonValue>;
	'orgs.getAppStoreProfile': Record<string, PodioJsonValue>;
	'orgs.getByUrl': Record<string, PodioJsonValue>;
	'orgs.getLoginReport': Array<PodioJsonValue>;
	'orgs.getMember': Record<string, PodioJsonValue>;
	'orgs.getSpaceByUrl': Record<string, PodioJsonValue>;
	'orgs.list': Array<PodioJsonValue>;
	'orgs.listAdminOrgsByEmail': Record<string, PodioJsonValue>;
	'orgs.listAdmins': Array<PodioJsonValue>;
	'orgs.listAllSpaces': Array<PodioJsonValue>;
	'orgs.listMemberSpaceMemberships': Array<PodioJsonValue>;
	'orgs.listMembers': Array<PodioJsonValue>;
	'orgs.listShared': Array<PodioJsonValue>;
	'orgs.listSpaces': Array<PodioJsonValue>;
	'orgs.searchMembers': PodioJsonValue;
	'orgs.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'orgs.updateAppStoreProfile':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'questions.answer':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'questions.create': Record<string, PodioJsonValue>;
	'questions.listAnswers': Array<PodioJsonValue>;
	'ratings.add': Record<string, PodioJsonValue>;
	'ratings.get': Record<string, PodioJsonValue>;
	'ratings.getLikeCount': Record<string, PodioJsonValue>;
	'ratings.getOwn': Record<string, PodioJsonValue>;
	'ratings.list': Record<string, PodioJsonValue>;
	'ratings.listAll': Array<PodioJsonValue>;
	'ratings.listLikedBy':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'ratings.remove':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'recurrences.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'recurrences.get': Record<string, PodioJsonValue>;
	'recurrences.set':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'references.countAccessibleBy': Record<string, PodioJsonValue>;
	'references.get': Record<string, PodioJsonValue>;
	'references.listAccessibleBy': Array<PodioJsonValue>;
	'references.resolveUrl':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'references.search': Array<PodioJsonValue>;
	'reminders.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'reminders.get': Record<string, PodioJsonValue>;
	'reminders.set':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'reminders.snooze':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'search.byAppInSpace':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'search.global': PodioJsonValue;
	'search.globalV2':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'search.inApp': PodioJsonValue;
	'search.inAppV2':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'search.inOrg': PodioJsonValue;
	'search.inOrgV2':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'search.inSpace': Array<PodioJsonValue>;
	'search.inSpaceV2':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaceMembers.acceptRequest':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaceMembers.add':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaceMembers.countByType': Record<string, PodioJsonValue>;
	'spaceMembers.end':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaceMembers.get': Record<string, PodioJsonValue>;
	'spaceMembers.getV2': Record<string, PodioJsonValue>;
	'spaceMembers.join':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaceMembers.list': Array<PodioJsonValue>;
	'spaceMembers.listByRole': PodioJsonValue;
	'spaceMembers.listV2': Array<PodioJsonValue>;
	'spaceMembers.request':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaceMembers.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaces.archive':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaces.create': Record<string, PodioJsonValue>;
	'spaces.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaces.get': Record<string, PodioJsonValue>;
	'spaces.getAvailableSeats': Record<string, PodioJsonValue>;
	'spaces.getByOrgAndUrlLabel': Record<string, PodioJsonValue>;
	'spaces.getByUrl': Record<string, PodioJsonValue>;
	'spaces.listAvailable': Array<PodioJsonValue>;
	'spaces.listByOrg':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaces.listTop': Array<PodioJsonValue>;
	'spaces.restore':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'spaces.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'statuses.create': Record<string, PodioJsonValue>;
	'statuses.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'statuses.get': Record<string, PodioJsonValue>;
	'statuses.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'stream.filterApp': PodioJsonValue;
	'stream.getApp': PodioJsonValue;
	'stream.getAppV3': PodioJsonValue;
	'stream.getGlobal': Array<PodioJsonValue>;
	'stream.getGlobalV3': PodioJsonValue;
	'stream.getObject': PodioJsonValue;
	'stream.getObjectEventGroup':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'stream.getObjectEventGroupByReference':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'stream.getObjectV3':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'stream.getOrg': PodioJsonValue;
	'stream.getOrgV3': PodioJsonValue;
	'stream.getSpace': PodioJsonValue;
	'stream.getSpaceV3': PodioJsonValue;
	'stream.getUser': PodioJsonValue;
	'stream.getUserV3': PodioJsonValue;
	'stream.listObjectEventGroups':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'subscriptions.get': Record<string, PodioJsonValue>;
	'subscriptions.getByReference': Record<string, PodioJsonValue>;
	'subscriptions.listInactive':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'subscriptions.subscribe': Record<string, PodioJsonValue>;
	'subscriptions.unsubscribe':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'subscriptions.unsubscribeByReference':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tags.create': {
		/** Podio accepted the call; it answered with no body. */
		success: true;
	};
	'tags.listByApp': Array<PodioJsonValue>;
	'tags.listByOrg': Array<PodioJsonValue>;
	'tags.listBySpace': Array<PodioJsonValue>;
	'tags.listTopByApp': Array<PodioJsonValue>;
	'tags.remove':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tags.searchApp': Array<PodioJsonValue>;
	'tags.searchOrg': Array<PodioJsonValue>;
	'tags.searchSpace': Array<PodioJsonValue>;
	'tags.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.assign':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.complete': Record<string, PodioJsonValue>;
	'tasks.countByReference': Record<string, PodioJsonValue>;
	'tasks.create': Record<string, PodioJsonValue>;
	'tasks.createLabel': Record<string, PodioJsonValue>;
	'tasks.createWithReference': Record<string, PodioJsonValue>;
	'tasks.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.deleteLabel':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.get': Record<string, PodioJsonValue>;
	'tasks.getOrgSummary': PodioJsonValue;
	'tasks.getPersonalSummary': PodioJsonValue;
	'tasks.getReferenceSummary': PodioJsonValue;
	'tasks.getSpaceSummary': PodioJsonValue;
	'tasks.getSummary': Record<string, PodioJsonValue>;
	'tasks.getTotals': Record<string, PodioJsonValue>;
	'tasks.getTotalsByTime': Record<string, PodioJsonValue>;
	'tasks.incomplete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.list': Array<PodioJsonValue>;
	'tasks.listByReference': Array<PodioJsonValue>;
	'tasks.listLabels': Array<PodioJsonValue>;
	'tasks.rank':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.removeReference':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.update': Record<string, PodioJsonValue>;
	'tasks.updateDescription':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.updateDue':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.updateLabel':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.updateLabels':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.updatePrivate': {
		/** Podio accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.updateReference':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'tasks.updateText':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'users.deleteProperty':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'users.get': Record<string, PodioJsonValue>;
	'users.getNotificationSetting': Record<string, PodioJsonValue>;
	'users.getNotificationSettings': Record<string, PodioJsonValue>;
	'users.getProfile': Record<string, PodioJsonValue>;
	'users.getProfileField': Array<PodioJsonValue>;
	'users.getProperty': PodioJsonValue;
	'users.getStatus': Record<string, PodioJsonValue>;
	'users.setProperties':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'users.setProperty':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'users.updateNotificationSetting':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'users.updateNotificationSettings':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'users.updateProfile':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'users.updateProfileField':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'views.create': Record<string, PodioJsonValue>;
	'views.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'views.get': Record<string, PodioJsonValue>;
	'views.list': Array<PodioJsonValue>;
	'views.makeDefault':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'views.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'views.updateLast':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.create': Record<string, PodioJsonValue>;
	'votings.createAnswer':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.deleteAnswer':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.get':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.getItemResult':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.list': Array<PodioJsonValue>;
	'votings.listItemResults':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.listVoters': Array<PodioJsonValue>;
	'votings.reorder':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.reorderAnswers':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.unvote':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.updateAnswer':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'votings.updateMany': Array<PodioJsonValue>;
	'votings.vote':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'widgets.clone': Record<string, PodioJsonValue>;
	'widgets.create': Record<string, PodioJsonValue>;
	'widgets.delete':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'widgets.get': Record<string, PodioJsonValue>;
	'widgets.list': Array<PodioJsonValue>;
	'widgets.update':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
	'widgets.updateOrder':
		| PodioJsonValue
		| {
				/** Podio accepted the call; it answered with no body. */ success: true;
		  };
};
