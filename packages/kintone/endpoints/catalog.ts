// Generated with endpoints/operation-types.ts from Kintone's OpenAPI spec:
// one entry per operation in kintone-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { kintoneSchemaEntry } from './openapi-schema';
import { createKintoneOperation as op } from './operations';

export const kintoneEndpointsNested = {
	appPreview: {
		addFields: op('appPreview.addFields'),
		addPlugins: op('appPreview.addPlugins'),
		create: op('appPreview.create'),
		deleteFields: op('appPreview.deleteFields'),
		deploy: op('appPreview.deploy'),
		getAcl: op('appPreview.getAcl'),
		getActions: op('appPreview.getActions'),
		getAdminNotes: op('appPreview.getAdminNotes'),
		getCustomize: op('appPreview.getCustomize'),
		getDeployStatus: op('appPreview.getDeployStatus'),
		getFieldAcl: op('appPreview.getFieldAcl'),
		getFields: op('appPreview.getFields'),
		getForm: op('appPreview.getForm'),
		getGeneralNotifications: op('appPreview.getGeneralNotifications'),
		getLayout: op('appPreview.getLayout'),
		getPlugins: op('appPreview.getPlugins'),
		getProcess: op('appPreview.getProcess'),
		getRecordAcl: op('appPreview.getRecordAcl'),
		getRecordNotifications: op('appPreview.getRecordNotifications'),
		getReminderNotifications: op('appPreview.getReminderNotifications'),
		getReports: op('appPreview.getReports'),
		getSettings: op('appPreview.getSettings'),
		getViews: op('appPreview.getViews'),
		updateAcl: op('appPreview.updateAcl'),
		updateActions: op('appPreview.updateActions'),
		updateAdminNotes: op('appPreview.updateAdminNotes'),
		updateCustomize: op('appPreview.updateCustomize'),
		updateFieldAcl: op('appPreview.updateFieldAcl'),
		updateFields: op('appPreview.updateFields'),
		updateGeneralNotifications: op('appPreview.updateGeneralNotifications'),
		updateLayout: op('appPreview.updateLayout'),
		updateProcess: op('appPreview.updateProcess'),
		updateRecordAcl: op('appPreview.updateRecordAcl'),
		updateRecordNotifications: op('appPreview.updateRecordNotifications'),
		updateReminderNotifications: op('appPreview.updateReminderNotifications'),
		updateReports: op('appPreview.updateReports'),
		updateSettings: op('appPreview.updateSettings'),
		updateViews: op('appPreview.updateViews'),
	},
	apps: {
		get: op('apps.get'),
		getAcl: op('apps.getAcl'),
		getActions: op('apps.getActions'),
		getAdminNotes: op('apps.getAdminNotes'),
		getCustomize: op('apps.getCustomize'),
		getFieldAcl: op('apps.getFieldAcl'),
		getFields: op('apps.getFields'),
		getForm: op('apps.getForm'),
		getGeneralNotifications: op('apps.getGeneralNotifications'),
		getLayout: op('apps.getLayout'),
		getPlugins: op('apps.getPlugins'),
		getProcess: op('apps.getProcess'),
		getRecordAcl: op('apps.getRecordAcl'),
		getRecordNotifications: op('apps.getRecordNotifications'),
		getReminderNotifications: op('apps.getReminderNotifications'),
		getReports: op('apps.getReports'),
		getSettings: op('apps.getSettings'),
		getStatistics: op('apps.getStatistics'),
		getViews: op('apps.getViews'),
		list: op('apps.list'),
		move: op('apps.move'),
		updateAcl: op('apps.updateAcl'),
		updateFieldAcl: op('apps.updateFieldAcl'),
		updateRecordAcl: op('apps.updateRecordAcl'),
	},
	bulk: {
		run: op('bulk.run'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		list: op('comments.list'),
	},
	cursors: {
		create: op('cursors.create'),
		delete: op('cursors.delete'),
		getRecords: op('cursors.getRecords'),
	},
	files: {
		download: op('files.download'),
		upload: op('files.upload'),
	},
	guests: {
		add: op('guests.add'),
		deleteMany: op('guests.deleteMany'),
	},
	plugins: {
		install: op('plugins.install'),
		list: op('plugins.list'),
		listApps: op('plugins.listApps'),
		listRequired: op('plugins.listRequired'),
		uninstall: op('plugins.uninstall'),
		update: op('plugins.update'),
	},
	records: {
		create: op('records.create'),
		createMany: op('records.createMany'),
		deleteMany: op('records.deleteMany'),
		evaluateAcl: op('records.evaluateAcl'),
		get: op('records.get'),
		list: op('records.list'),
		update: op('records.update'),
		updateAssignees: op('records.updateAssignees'),
		updateMany: op('records.updateMany'),
		updateStatus: op('records.updateStatus'),
		updateStatuses: op('records.updateStatuses'),
	},
	search: {
		run: op('search.run'),
	},
	spaces: {
		createFromTemplate: op('spaces.createFromTemplate'),
		delete: op('spaces.delete'),
		get: op('spaces.get'),
		getStatistics: op('spaces.getStatistics'),
		listMembers: op('spaces.listMembers'),
		update: op('spaces.update'),
		updateBody: op('spaces.updateBody'),
		updateMembers: op('spaces.updateMembers'),
	},
	threads: {
		addComment: op('threads.addComment'),
		create: op('threads.create'),
		update: op('threads.update'),
	},
} as const;

export const kintoneEndpointSchemas = {
	'appPreview.addFields': kintoneSchemaEntry('appPreview.addFields'),
	'appPreview.addPlugins': kintoneSchemaEntry('appPreview.addPlugins'),
	'appPreview.create': kintoneSchemaEntry('appPreview.create'),
	'appPreview.deleteFields': kintoneSchemaEntry('appPreview.deleteFields'),
	'appPreview.deploy': kintoneSchemaEntry('appPreview.deploy'),
	'appPreview.getAcl': kintoneSchemaEntry('appPreview.getAcl'),
	'appPreview.getActions': kintoneSchemaEntry('appPreview.getActions'),
	'appPreview.getAdminNotes': kintoneSchemaEntry('appPreview.getAdminNotes'),
	'appPreview.getCustomize': kintoneSchemaEntry('appPreview.getCustomize'),
	'appPreview.getDeployStatus': kintoneSchemaEntry(
		'appPreview.getDeployStatus',
	),
	'appPreview.getFieldAcl': kintoneSchemaEntry('appPreview.getFieldAcl'),
	'appPreview.getFields': kintoneSchemaEntry('appPreview.getFields'),
	'appPreview.getForm': kintoneSchemaEntry('appPreview.getForm'),
	'appPreview.getGeneralNotifications': kintoneSchemaEntry(
		'appPreview.getGeneralNotifications',
	),
	'appPreview.getLayout': kintoneSchemaEntry('appPreview.getLayout'),
	'appPreview.getPlugins': kintoneSchemaEntry('appPreview.getPlugins'),
	'appPreview.getProcess': kintoneSchemaEntry('appPreview.getProcess'),
	'appPreview.getRecordAcl': kintoneSchemaEntry('appPreview.getRecordAcl'),
	'appPreview.getRecordNotifications': kintoneSchemaEntry(
		'appPreview.getRecordNotifications',
	),
	'appPreview.getReminderNotifications': kintoneSchemaEntry(
		'appPreview.getReminderNotifications',
	),
	'appPreview.getReports': kintoneSchemaEntry('appPreview.getReports'),
	'appPreview.getSettings': kintoneSchemaEntry('appPreview.getSettings'),
	'appPreview.getViews': kintoneSchemaEntry('appPreview.getViews'),
	'appPreview.updateAcl': kintoneSchemaEntry('appPreview.updateAcl'),
	'appPreview.updateActions': kintoneSchemaEntry('appPreview.updateActions'),
	'appPreview.updateAdminNotes': kintoneSchemaEntry(
		'appPreview.updateAdminNotes',
	),
	'appPreview.updateCustomize': kintoneSchemaEntry(
		'appPreview.updateCustomize',
	),
	'appPreview.updateFieldAcl': kintoneSchemaEntry('appPreview.updateFieldAcl'),
	'appPreview.updateFields': kintoneSchemaEntry('appPreview.updateFields'),
	'appPreview.updateGeneralNotifications': kintoneSchemaEntry(
		'appPreview.updateGeneralNotifications',
	),
	'appPreview.updateLayout': kintoneSchemaEntry('appPreview.updateLayout'),
	'appPreview.updateProcess': kintoneSchemaEntry('appPreview.updateProcess'),
	'appPreview.updateRecordAcl': kintoneSchemaEntry(
		'appPreview.updateRecordAcl',
	),
	'appPreview.updateRecordNotifications': kintoneSchemaEntry(
		'appPreview.updateRecordNotifications',
	),
	'appPreview.updateReminderNotifications': kintoneSchemaEntry(
		'appPreview.updateReminderNotifications',
	),
	'appPreview.updateReports': kintoneSchemaEntry('appPreview.updateReports'),
	'appPreview.updateSettings': kintoneSchemaEntry('appPreview.updateSettings'),
	'appPreview.updateViews': kintoneSchemaEntry('appPreview.updateViews'),
	'apps.get': kintoneSchemaEntry('apps.get'),
	'apps.getAcl': kintoneSchemaEntry('apps.getAcl'),
	'apps.getActions': kintoneSchemaEntry('apps.getActions'),
	'apps.getAdminNotes': kintoneSchemaEntry('apps.getAdminNotes'),
	'apps.getCustomize': kintoneSchemaEntry('apps.getCustomize'),
	'apps.getFieldAcl': kintoneSchemaEntry('apps.getFieldAcl'),
	'apps.getFields': kintoneSchemaEntry('apps.getFields'),
	'apps.getForm': kintoneSchemaEntry('apps.getForm'),
	'apps.getGeneralNotifications': kintoneSchemaEntry(
		'apps.getGeneralNotifications',
	),
	'apps.getLayout': kintoneSchemaEntry('apps.getLayout'),
	'apps.getPlugins': kintoneSchemaEntry('apps.getPlugins'),
	'apps.getProcess': kintoneSchemaEntry('apps.getProcess'),
	'apps.getRecordAcl': kintoneSchemaEntry('apps.getRecordAcl'),
	'apps.getRecordNotifications': kintoneSchemaEntry(
		'apps.getRecordNotifications',
	),
	'apps.getReminderNotifications': kintoneSchemaEntry(
		'apps.getReminderNotifications',
	),
	'apps.getReports': kintoneSchemaEntry('apps.getReports'),
	'apps.getSettings': kintoneSchemaEntry('apps.getSettings'),
	'apps.getStatistics': kintoneSchemaEntry('apps.getStatistics'),
	'apps.getViews': kintoneSchemaEntry('apps.getViews'),
	'apps.list': kintoneSchemaEntry('apps.list'),
	'apps.move': kintoneSchemaEntry('apps.move'),
	'apps.updateAcl': kintoneSchemaEntry('apps.updateAcl'),
	'apps.updateFieldAcl': kintoneSchemaEntry('apps.updateFieldAcl'),
	'apps.updateRecordAcl': kintoneSchemaEntry('apps.updateRecordAcl'),
	'bulk.run': kintoneSchemaEntry('bulk.run'),
	'comments.create': kintoneSchemaEntry('comments.create'),
	'comments.delete': kintoneSchemaEntry('comments.delete'),
	'comments.list': kintoneSchemaEntry('comments.list'),
	'cursors.create': kintoneSchemaEntry('cursors.create'),
	'cursors.delete': kintoneSchemaEntry('cursors.delete'),
	'cursors.getRecords': kintoneSchemaEntry('cursors.getRecords'),
	'files.download': kintoneSchemaEntry('files.download'),
	'files.upload': kintoneSchemaEntry('files.upload'),
	'guests.add': kintoneSchemaEntry('guests.add'),
	'guests.deleteMany': kintoneSchemaEntry('guests.deleteMany'),
	'plugins.install': kintoneSchemaEntry('plugins.install'),
	'plugins.list': kintoneSchemaEntry('plugins.list'),
	'plugins.listApps': kintoneSchemaEntry('plugins.listApps'),
	'plugins.listRequired': kintoneSchemaEntry('plugins.listRequired'),
	'plugins.uninstall': kintoneSchemaEntry('plugins.uninstall'),
	'plugins.update': kintoneSchemaEntry('plugins.update'),
	'records.create': kintoneSchemaEntry('records.create'),
	'records.createMany': kintoneSchemaEntry('records.createMany'),
	'records.deleteMany': kintoneSchemaEntry('records.deleteMany'),
	'records.evaluateAcl': kintoneSchemaEntry('records.evaluateAcl'),
	'records.get': kintoneSchemaEntry('records.get'),
	'records.list': kintoneSchemaEntry('records.list'),
	'records.update': kintoneSchemaEntry('records.update'),
	'records.updateAssignees': kintoneSchemaEntry('records.updateAssignees'),
	'records.updateMany': kintoneSchemaEntry('records.updateMany'),
	'records.updateStatus': kintoneSchemaEntry('records.updateStatus'),
	'records.updateStatuses': kintoneSchemaEntry('records.updateStatuses'),
	'search.run': kintoneSchemaEntry('search.run'),
	'spaces.createFromTemplate': kintoneSchemaEntry('spaces.createFromTemplate'),
	'spaces.delete': kintoneSchemaEntry('spaces.delete'),
	'spaces.get': kintoneSchemaEntry('spaces.get'),
	'spaces.getStatistics': kintoneSchemaEntry('spaces.getStatistics'),
	'spaces.listMembers': kintoneSchemaEntry('spaces.listMembers'),
	'spaces.update': kintoneSchemaEntry('spaces.update'),
	'spaces.updateBody': kintoneSchemaEntry('spaces.updateBody'),
	'spaces.updateMembers': kintoneSchemaEntry('spaces.updateMembers'),
	'threads.addComment': kintoneSchemaEntry('threads.addComment'),
	'threads.create': kintoneSchemaEntry('threads.create'),
	'threads.update': kintoneSchemaEntry('threads.update'),
} satisfies RequiredPluginEndpointSchemas<typeof kintoneEndpointsNested>;

export const kintoneEndpointMeta = {
	'appPreview.addFields': {
		riskLevel: 'write',
		description:
			'Adds fields to a form of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.addPlugins': {
		riskLevel: 'write',
		description:
			'Adds Plug-ins to an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.create': {
		riskLevel: 'write',
		description:
			'Creates a preview App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.deleteFields': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes fields from a form of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.deploy': {
		riskLevel: 'destructive',
		description:
			'Updates the settings of a pre-live App to the live App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getAcl': {
		riskLevel: 'read',
		description:
			'Gets the App permissions of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getActions': {
		riskLevel: 'read',
		description:
			'Gets the Action settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getAdminNotes': {
		riskLevel: 'read',
		description:
			'Gets notes for app administrator and their settings. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getCustomize': {
		riskLevel: 'read',
		description:
			'Gets the JavaScript and CSS Customization settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getDeployStatus': {
		riskLevel: 'read',
		description:
			'Gets the deployment status of the App settings for multiple Apps. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getFieldAcl': {
		riskLevel: 'read',
		description:
			'Gets the Field permission settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getFields': {
		riskLevel: 'read',
		description:
			'Gets the list of fields and field settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getForm': {
		riskLevel: 'read',
		description:
			'Retrieves the form details of an app. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getGeneralNotifications': {
		riskLevel: 'read',
		description:
			'Gets the General Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getLayout': {
		riskLevel: 'read',
		description:
			'Gets the field layout info of a form in an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getPlugins': {
		riskLevel: 'read',
		description:
			'Gets the list of Plug-ins added to an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getProcess': {
		riskLevel: 'read',
		description:
			'Gets the process management settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getRecordAcl': {
		riskLevel: 'read',
		description:
			'Gets the Record permission settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getRecordNotifications': {
		riskLevel: 'read',
		description:
			'Gets the Per Record Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getReminderNotifications': {
		riskLevel: 'read',
		description:
			'Gets the Reminder Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getReports': {
		riskLevel: 'read',
		description:
			'Gets the Graph settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getSettings': {
		riskLevel: 'read',
		description:
			'Gets the description, name, icon, revision and color theme of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.getViews': {
		riskLevel: 'read',
		description:
			'Gets the View settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateAcl': {
		riskLevel: 'destructive',
		description:
			'Updates the App permissions of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateActions': {
		riskLevel: 'write',
		description:
			'Updates the Action settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateAdminNotes': {
		riskLevel: 'write',
		description:
			'Update the notes for App administrators and their settings. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateCustomize': {
		riskLevel: 'destructive',
		description:
			'Updates the JavaScript and CSS Customization settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateFieldAcl': {
		riskLevel: 'destructive',
		description:
			'Updates the Field permission settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateFields': {
		riskLevel: 'write',
		description:
			'Updates the field settings of fields in a form of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateGeneralNotifications': {
		riskLevel: 'write',
		description:
			'Updates the General Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateLayout': {
		riskLevel: 'write',
		description:
			'Updates the field layout info of a form in an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateProcess': {
		riskLevel: 'write',
		description:
			'Updates the process management settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateRecordAcl': {
		riskLevel: 'destructive',
		description:
			'Updates the Record permission settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateRecordNotifications': {
		riskLevel: 'write',
		description:
			'Updates the Per Record Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateReminderNotifications': {
		riskLevel: 'write',
		description:
			'Updates the Reminder Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateReports': {
		riskLevel: 'write',
		description:
			'Updates the Graph settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateSettings': {
		riskLevel: 'write',
		description:
			'Updates the description, name, icon, revision and color theme of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'appPreview.updateViews': {
		riskLevel: 'write',
		description:
			'Updates the View settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.get': {
		riskLevel: 'read',
		description:
			'Gets general information of an App, including the name, description, related Space, creator and updater information. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getAcl': {
		riskLevel: 'read',
		description:
			'Gets the App permissions of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getActions': {
		riskLevel: 'read',
		description:
			'Gets the Action settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getAdminNotes': {
		riskLevel: 'read',
		description:
			'Gets notes for app administrator and their settings. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getCustomize': {
		riskLevel: 'read',
		description:
			'Gets the JavaScript and CSS Customization settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getFieldAcl': {
		riskLevel: 'read',
		description:
			'Gets the Field permission settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getFields': {
		riskLevel: 'read',
		description:
			'Gets the list of fields and field settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getForm': {
		riskLevel: 'read',
		description:
			'Retrieves the form details of an app. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getGeneralNotifications': {
		riskLevel: 'read',
		description:
			'Gets the General Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getLayout': {
		riskLevel: 'read',
		description:
			'Gets the field layout info of a form in an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getPlugins': {
		riskLevel: 'read',
		description:
			'Gets the list of Plug-ins added to an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getProcess': {
		riskLevel: 'read',
		description:
			'Gets the process management settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getRecordAcl': {
		riskLevel: 'read',
		description:
			'Gets the Record permission settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getRecordNotifications': {
		riskLevel: 'read',
		description:
			'Gets the Per Record Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getReminderNotifications': {
		riskLevel: 'read',
		description:
			'Gets the Reminder Notification settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getReports': {
		riskLevel: 'read',
		description:
			'Gets the Graph settings of the App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getSettings': {
		riskLevel: 'read',
		description:
			'Gets the description, name, icon, revision and color theme of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.getStatistics': {
		riskLevel: 'read',
		description:
			'Get apps statistics. Lists each app with its record count, storage use, daily API request count, field, webhook and API token counts, space and last changes. Wide Course only (cybozu.dev); other plans answer 403 CB_NO02 "No privilege to proceed."',
	},
	'apps.getViews': {
		riskLevel: 'read',
		description:
			'Gets the View settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.list': {
		riskLevel: 'read',
		description:
			'Gets general information of multiple Apps, including the name, description, related Space, creator and updater information. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.move': {
		riskLevel: 'destructive',
		description:
			'Changes the Space where an App belongs to. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.updateAcl': {
		riskLevel: 'destructive',
		description:
			'Updates the App permissions of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.updateFieldAcl': {
		riskLevel: 'destructive',
		description:
			'Updates the Field permission settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'apps.updateRecordAcl': {
		riskLevel: 'destructive',
		description:
			'Updates the Record permission settings of an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'bulk.run': {
		riskLevel: 'destructive',
		description:
			'Runs multiple API requests sequentially to multiple Apps. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description:
			'Add a comment to a record in an App. Other users with access to the record see the comment; mentions notify the people named. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a comment in a record in an app. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Retrieves multiple comments from a record in an app. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'cursors.create': {
		riskLevel: 'read',
		description:
			'Adds a cursor so that large amount of records can be obtained from an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'cursors.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a cursor by specifying the cursor ID. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'cursors.getRecords': {
		riskLevel: 'read',
		description:
			'Retrieves multiple records from an App by specifying the cursor ID. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			'Downloads files from an attachment field in an app. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Uploads a file to Kintone. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'guests.add': {
		riskLevel: 'destructive',
		description:
			'Adds Guest users to Kintone. Kintone emails each guest an invitation. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'guests.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Guest user from Kintone. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'plugins.install': {
		riskLevel: 'destructive',
		description:
			'Imports a plug-in into Kintone. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'plugins.list': {
		riskLevel: 'read',
		description:
			'Gets the list of plug-ins imported into Kintone. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'plugins.listApps': {
		riskLevel: 'read',
		description:
			'Gets Apps that have the specified plug-In added. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'plugins.listRequired': {
		riskLevel: 'read',
		description:
			'Gets the list of plug-ins that have been deleted from Kintone, but have already been added to Apps. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'plugins.uninstall': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Uninstalls a plug-in from the Kintone environment. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'plugins.update': {
		riskLevel: 'destructive',
		description:
			'Updates an imported plug-in in Kintone. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.create': {
		riskLevel: 'write',
		description:
			'Adds 1 record to an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.createMany': {
		riskLevel: 'write',
		description:
			'Adds multiple records to an App. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes multiple records in an app. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.evaluateAcl': {
		riskLevel: 'read',
		description:
			"Evaluates the API users permission's for records and fields within an App. Pass guestSpaceId for an App or Space in a guest space.",
	},
	'records.get': {
		riskLevel: 'read',
		description:
			'Retrieves details of 1 record from an App by specifying the App ID and Record ID. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.list': {
		riskLevel: 'read',
		description:
			'Retrieves details of multiple records from an App by specifying the App ID and a query string. Seen live: a `like` search can miss records written a moment earlier (right after records.createMany it counted 1 of 3 new records, and all 3 a second later); read again after a short wait. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.update': {
		riskLevel: 'write',
		description:
			'Updates details of 1 record in an App by specifying its record number, or a different unique key. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.updateAssignees': {
		riskLevel: 'destructive',
		description:
			'Updates the Assignees of a Record status, that was set with the Process Management feature. Assigns the record to people under Process Management. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.updateMany': {
		riskLevel: 'write',
		description:
			'Updates details of multiple records in an App, by specifying their record numbers, or their unique keys. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.updateStatus': {
		riskLevel: 'destructive',
		description:
			'Updates the Status of a record of an App, that was set with the Process Management feature. Moves the record along its Process Management workflow, which can assign it to other people. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'records.updateStatuses': {
		riskLevel: 'destructive',
		description:
			'Updates the Statuses of Multiple records of an App, that were set with the Process Management feature. Moves up to 100 records along their Process Management workflow, which can assign them to other people. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'search.run': {
		riskLevel: 'read',
		description:
			'Searches across Kintone, including App records and Thread posts. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'spaces.createFromTemplate': {
		riskLevel: 'destructive',
		description:
			'Creates a Space from a Space template. Adds the listed members to the new space. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'spaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Space. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'spaces.get': {
		riskLevel: 'read',
		description:
			'Gets information of a Space. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'spaces.getStatistics': {
		riskLevel: 'read',
		description:
			'Get spaces statistics. Lists each space with its member and administrator counts, privacy, guest flag and last changes. Wide Course only (cybozu.dev); other plans answer 403 CB_NO02 "No privilege to proceed."',
	},
	'spaces.listMembers': {
		riskLevel: 'read',
		description:
			'Gets the list of Space Members of a Space. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'spaces.update': {
		riskLevel: 'destructive',
		description:
			'Updates the settings of a Space. isPrivate: false opens the space to every user in the Kintone environment. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'spaces.updateBody': {
		riskLevel: 'write',
		description:
			'Updates the body of a Space. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'spaces.updateMembers': {
		riskLevel: 'destructive',
		description:
			'Updates the Members of a Space. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'threads.addComment': {
		riskLevel: 'destructive',
		description:
			'Adds a comment to a Thread of a Space. Space members see the comment; mentions notify the people named. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'threads.create': {
		riskLevel: 'destructive',
		description:
			'Adds a Thread in a Space. Space members see the new thread. Pass guestSpaceId for an App or Space in a guest space.',
	},
	'threads.update': {
		riskLevel: 'write',
		description:
			'Updates a Thread of a Space. Pass guestSpaceId for an App or Space in a guest space.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof kintoneEndpointsNested>;
