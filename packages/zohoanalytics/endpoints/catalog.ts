// Generated with endpoints/operation-types.ts from ZohoAnalytics's OpenAPI spec:
// one entry per operation in zohoanalytics-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohoanalyticsSchemaEntry } from './openapi-schema';
import { createZohoAnalyticsOperation as op } from './operations';

export const zohoanalyticsEndpointsNested = {
	alerts: {
		changeAlertStatus: op('alerts.changeAlertStatus'),
		create: op('alerts.create'),
		delete: op('alerts.delete'),
		getConfiguration: op('alerts.getConfiguration'),
		getEvents: op('alerts.getEvents'),
		getViewMetadataFor: op('alerts.getViewMetadataFor'),
		listByView: op('alerts.listByView'),
		listByWorkspace: op('alerts.listByWorkspace'),
		run: op('alerts.run'),
		update: op('alerts.update'),
	},
	autoAnalysis: {
		autoAnalyseColumn: op('autoAnalysis.autoAnalyseColumn'),
		autoAnalyseView: op('autoAnalysis.autoAnalyseView'),
	},
	autoMl: {
		autoMLWhatIfAnalysis: op('autoMl.autoMLWhatIfAnalysis'),
		createAnalysis: op('autoMl.createAnalysis'),
		createAnalysisDeployment: op('autoMl.createAnalysisDeployment'),
		deleteAutoMLAnalysis: op('autoMl.deleteAutoMLAnalysis'),
		deleteAutoMLAnalysisModel: op('autoMl.deleteAutoMLAnalysisModel'),
		deleteAutoMLAnalysisModelDeployment: op(
			'autoMl.deleteAutoMLAnalysisModelDeployment',
		),
		getAnalysisDetails: op('autoMl.getAnalysisDetails'),
		getAnalysisInOrg: op('autoMl.getAnalysisInOrg'),
		getAnalysisInWorkspace: op('autoMl.getAnalysisInWorkspace'),
		getDeploymentsForModel: op('autoMl.getDeploymentsForModel'),
		runAnalysis: op('autoMl.runAnalysis'),
	},
	backups: {
		backupWorkspaceNow: op('backups.backupWorkspaceNow'),
		downloadWorkspace: op('backups.downloadWorkspace'),
		getWorkspace: op('backups.getWorkspace'),
		getWorkspaceBackupStatus: op('backups.getWorkspaceBackupStatus'),
		getWorkspaceRestoreStatus: op('backups.getWorkspaceRestoreStatus'),
		restoreWorkspaceFrom: op('backups.restoreWorkspaceFrom'),
	},
	columns: {
		create: op('columns.create'),
		delete: op('columns.delete'),
		getDependents: op('columns.getDependents'),
		hide: op('columns.hide'),
		reorder: op('columns.reorder'),
		show: op('columns.show'),
		sortDataBy: op('columns.sortDataBy'),
		update: op('columns.update'),
	},
	connections: {
		getDatasources: op('connections.getDatasources'),
		getLastImportDetails: op('connections.getLastImportDetails'),
		refetchDatasource: op('connections.refetchDatasource'),
		syncDatasource: op('connections.syncDatasource'),
		updateDatasource: op('connections.updateDatasource'),
	},
	dashboards: {
		create: op('dashboards.create'),
		getMetadata: op('dashboards.getMetadata'),
		update: op('dashboards.update'),
	},
	domains: {
		disableDomainWorkspace: op('domains.disableDomainWorkspace'),
		enableDomainWorkspace: op('domains.enableDomainWorkspace'),
	},
	emailSchedules: {
		changeEmailScheduleStatus: op('emailSchedules.changeEmailScheduleStatus'),
		create: op('emailSchedules.create'),
		delete: op('emailSchedules.delete'),
		list: op('emailSchedules.list'),
		triggerEmailSchedule: op('emailSchedules.triggerEmailSchedule'),
		update: op('emailSchedules.update'),
	},
	embeds: {
		getUrl: op('embeds.getUrl'),
	},
	exportJobs: {
		createSQLQuery: op('exportJobs.createSQLQuery'),
		createViewId: op('exportJobs.createViewId'),
		downloadExportedData: op('exportJobs.downloadExportedData'),
		getDetails: op('exportJobs.getDetails'),
	},
	exports: {
		exportDataView: op('exports.exportDataView'),
	},
	folders: {
		changeFolderHierarchy: op('folders.changeFolderHierarchy'),
		changeFolderPosition: op('folders.changeFolderPosition'),
		create: op('folders.create'),
		delete: op('folders.delete'),
		list: op('folders.list'),
		makeDefault: op('folders.makeDefault'),
		moveViewsTo: op('folders.moveViewsTo'),
		update: op('folders.update'),
	},
	formulaColumns: {
		copyFormulas: op('formulaColumns.copyFormulas'),
		create: op('formulaColumns.create'),
		delete: op('formulaColumns.delete'),
		getCustomFormulaList: op('formulaColumns.getCustomFormulaList'),
		update: op('formulaColumns.update'),
	},
	formulas: {
		addAggregate: op('formulas.addAggregate'),
		deleteAggregate: op('formulas.deleteAggregate'),
		editAggregate: op('formulas.editAggregate'),
		getAggregateFormulaDependents: op('formulas.getAggregateFormulaDependents'),
		getAggregateFormulaList: op('formulas.getAggregateFormulaList'),
		getAggregateFormulaValue: op('formulas.getAggregateFormulaValue'),
		getAggregateFormulasInWorkspace: op(
			'formulas.getAggregateFormulasInWorkspace',
		),
	},
	groups: {
		addMembers: op('groups.addMembers'),
		create: op('groups.create'),
		delete: op('groups.delete'),
		getDetails: op('groups.getDetails'),
		list: op('groups.list'),
		removeMembers: op('groups.removeMembers'),
		update: op('groups.update'),
	},
	importJobs: {
		batchImportExistingTable: op('importJobs.batchImportExistingTable'),
		batchImportNewTable: op('importJobs.batchImportNewTable'),
		createExistingTable: op('importJobs.createExistingTable'),
		createNewTable: op('importJobs.createNewTable'),
		getDetails: op('importJobs.getDetails'),
	},
	imports: {
		importDataExistingTable: op('imports.importDataExistingTable'),
		importDataNewTable: op('imports.importDataNewTable'),
	},
	linkedWorkspaces: {
		create: op('linkedWorkspaces.create'),
		getForMasterWorkspace: op('linkedWorkspaces.getForMasterWorkspace'),
		getForOrganization: op('linkedWorkspaces.getForOrganization'),
		getLinkableWorkspaces: op('linkedWorkspaces.getLinkableWorkspaces'),
		getSyncDetails: op('linkedWorkspaces.getSyncDetails'),
		getWorkspaceLinkingCompatibility: op(
			'linkedWorkspaces.getWorkspaceLinkingCompatibility',
		),
		linkWorkspaces: op('linkedWorkspaces.linkWorkspaces'),
		unlinkWorkspaces: op('linkedWorkspaces.unlinkWorkspaces'),
	},
	lookups: {
		create: op('lookups.create'),
		delete: op('lookups.delete'),
	},
	organizationResources: {
		listDashboards: op('organizationResources.listDashboards'),
		listRecentItems: op('organizationResources.listRecentItems'),
		listWorkspaces: op('organizationResources.listWorkspaces'),
	},
	organizations: {
		getMetaDetails: op('organizations.getMetaDetails'),
		getResourceDetails: op('organizations.getResourceDetails'),
		getSubscriptionDetails: op('organizations.getSubscriptionDetails'),
		list: op('organizations.list'),
	},
	publishing: {
		createPrivateUrl: op('publishing.createPrivateUrl'),
		getPrivateUrl: op('publishing.getPrivateUrl'),
		getPublishConfigurations: op('publishing.getPublishConfigurations'),
		makeViewsPublic: op('publishing.makeViewsPublic'),
		removePrivateAccess: op('publishing.removePrivateAccess'),
		removePublicPermission: op('publishing.removePublicPermission'),
		updatePublishConfigurations: op('publishing.updatePublishConfigurations'),
	},
	queryTables: {
		create: op('queryTables.create'),
		getDetails: op('queryTables.getDetails'),
		list: op('queryTables.list'),
		update: op('queryTables.update'),
	},
	reports: {
		create: op('reports.create'),
		getMetadata: op('reports.getMetadata'),
		update: op('reports.update'),
	},
	roles: {
		createCustom: op('roles.createCustom'),
		deleteCustom: op('roles.deleteCustom'),
		getCustom: op('roles.getCustom'),
		updateCustom: op('roles.updateCustom'),
	},
	rows: {
		create: op('rows.create'),
		deleteMany: op('rows.deleteMany'),
		updateMany: op('rows.updateMany'),
	},
	security: {
		getOrgAccessRestrictions: op('security.getOrgAccessRestrictions'),
		getWorkspaceAccessRestrictions: op(
			'security.getWorkspaceAccessRestrictions',
		),
		updateOrgAccessRestrictions: op('security.updateOrgAccessRestrictions'),
		updateWorkspaceAccessRestrictions: op(
			'security.updateWorkspaceAccessRestrictions',
		),
	},
	shares: {
		delete: op('shares.delete'),
		getSharedDetailsForViews: op('shares.getSharedDetailsForViews'),
		getUserPermissions: op('shares.getUserPermissions'),
		getWorkspaceSharedDetails: op('shares.getWorkspaceSharedDetails'),
		shareViews: op('shares.shareViews'),
		updateSharedDetailsForView: op('shares.updateSharedDetailsForView'),
	},
	slideshows: {
		create: op('slideshows.create'),
		delete: op('slideshows.delete'),
		getDetails: op('slideshows.getDetails'),
		getUrl: op('slideshows.getUrl'),
		list: op('slideshows.list'),
		update: op('slideshows.update'),
	},
	tables: {
		create: op('tables.create'),
		getMetadata: op('tables.getMetadata'),
	},
	tags: {
		addToView: op('tags.addToView'),
		addToViews: op('tags.addToViews'),
		create: op('tags.create'),
		delete: op('tags.delete'),
		getTaggedViews: op('tags.getTaggedViews'),
		getView: op('tags.getView'),
		list: op('tags.list'),
		removeFromView: op('tags.removeFromView'),
		removeFromViews: op('tags.removeFromViews'),
		update: op('tags.update'),
	},
	trash: {
		deleteTrashView: op('trash.deleteTrashView'),
		getViews: op('trash.getViews'),
		restoreTrashView: op('trash.restoreTrashView'),
	},
	users: {
		changeUserRole: op('users.changeUserRole'),
		create: op('users.create'),
		deActivate: op('users.deActivate'),
		delete: op('users.delete'),
		getOrgAdmins: op('users.getOrgAdmins'),
		list: op('users.list'),
		update: op('users.update'),
	},
	variables: {
		create: op('variables.create'),
		delete: op('variables.delete'),
		getDetails: op('variables.getDetails'),
		list: op('variables.list'),
		update: op('variables.update'),
	},
	viewPreferences: {
		addFavoriteView: op('viewPreferences.addFavoriteView'),
		removeFavoriteView: op('viewPreferences.removeFavoriteView'),
	},
	views: {
		create: op('views.create'),
		createSimilar: op('views.createSimilar'),
		delete: op('views.delete'),
		getDependents: op('views.getDependents'),
		getDetails: op('views.getDetails'),
		getUrl: op('views.getUrl'),
		list: op('views.list'),
		saveAs: op('views.saveAs'),
		update: op('views.update'),
	},
	workspacePreferences: {
		addDefaultWorkspace: op('workspacePreferences.addDefaultWorkspace'),
		addFavoriteWorkspace: op('workspacePreferences.addFavoriteWorkspace'),
		removeDefaultWorkspace: op('workspacePreferences.removeDefaultWorkspace'),
		removeFavoriteWorkspace: op('workspacePreferences.removeFavoriteWorkspace'),
	},
	workspaceUsers: {
		addWorkspaceAdmins: op('workspaceUsers.addWorkspaceAdmins'),
		changeWorkspaceUsersRole: op('workspaceUsers.changeWorkspaceUsersRole'),
		changeWorkspaceUsersStatus: op('workspaceUsers.changeWorkspaceUsersStatus'),
		create: op('workspaceUsers.create'),
		delete: op('workspaceUsers.delete'),
		getWorkspaceAdmins: op('workspaceUsers.getWorkspaceAdmins'),
		list: op('workspaceUsers.list'),
		removeWorkspaceAdmins: op('workspaceUsers.removeWorkspaceAdmins'),
	},
	workspaces: {
		copyWorkspace: op('workspaces.copyWorkspace'),
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		exportAsTemplate: op('workspaces.exportAsTemplate'),
		get: op('workspaces.get'),
		revealSecretKey: op('workspaces.revealSecretKey'),
		update: op('workspaces.update'),
	},
} as const;

export const zohoanalyticsEndpointSchemas = {
	'alerts.changeAlertStatus': zohoanalyticsSchemaEntry(
		'alerts.changeAlertStatus',
	),
	'alerts.create': zohoanalyticsSchemaEntry('alerts.create'),
	'alerts.delete': zohoanalyticsSchemaEntry('alerts.delete'),
	'alerts.getConfiguration': zohoanalyticsSchemaEntry(
		'alerts.getConfiguration',
	),
	'alerts.getEvents': zohoanalyticsSchemaEntry('alerts.getEvents'),
	'alerts.getViewMetadataFor': zohoanalyticsSchemaEntry(
		'alerts.getViewMetadataFor',
	),
	'alerts.listByView': zohoanalyticsSchemaEntry('alerts.listByView'),
	'alerts.listByWorkspace': zohoanalyticsSchemaEntry('alerts.listByWorkspace'),
	'alerts.run': zohoanalyticsSchemaEntry('alerts.run'),
	'alerts.update': zohoanalyticsSchemaEntry('alerts.update'),
	'autoAnalysis.autoAnalyseColumn': zohoanalyticsSchemaEntry(
		'autoAnalysis.autoAnalyseColumn',
	),
	'autoAnalysis.autoAnalyseView': zohoanalyticsSchemaEntry(
		'autoAnalysis.autoAnalyseView',
	),
	'autoMl.autoMLWhatIfAnalysis': zohoanalyticsSchemaEntry(
		'autoMl.autoMLWhatIfAnalysis',
	),
	'autoMl.createAnalysis': zohoanalyticsSchemaEntry('autoMl.createAnalysis'),
	'autoMl.createAnalysisDeployment': zohoanalyticsSchemaEntry(
		'autoMl.createAnalysisDeployment',
	),
	'autoMl.deleteAutoMLAnalysis': zohoanalyticsSchemaEntry(
		'autoMl.deleteAutoMLAnalysis',
	),
	'autoMl.deleteAutoMLAnalysisModel': zohoanalyticsSchemaEntry(
		'autoMl.deleteAutoMLAnalysisModel',
	),
	'autoMl.deleteAutoMLAnalysisModelDeployment': zohoanalyticsSchemaEntry(
		'autoMl.deleteAutoMLAnalysisModelDeployment',
	),
	'autoMl.getAnalysisDetails': zohoanalyticsSchemaEntry(
		'autoMl.getAnalysisDetails',
	),
	'autoMl.getAnalysisInOrg': zohoanalyticsSchemaEntry(
		'autoMl.getAnalysisInOrg',
	),
	'autoMl.getAnalysisInWorkspace': zohoanalyticsSchemaEntry(
		'autoMl.getAnalysisInWorkspace',
	),
	'autoMl.getDeploymentsForModel': zohoanalyticsSchemaEntry(
		'autoMl.getDeploymentsForModel',
	),
	'autoMl.runAnalysis': zohoanalyticsSchemaEntry('autoMl.runAnalysis'),
	'backups.backupWorkspaceNow': zohoanalyticsSchemaEntry(
		'backups.backupWorkspaceNow',
	),
	'backups.downloadWorkspace': zohoanalyticsSchemaEntry(
		'backups.downloadWorkspace',
	),
	'backups.getWorkspace': zohoanalyticsSchemaEntry('backups.getWorkspace'),
	'backups.getWorkspaceBackupStatus': zohoanalyticsSchemaEntry(
		'backups.getWorkspaceBackupStatus',
	),
	'backups.getWorkspaceRestoreStatus': zohoanalyticsSchemaEntry(
		'backups.getWorkspaceRestoreStatus',
	),
	'backups.restoreWorkspaceFrom': zohoanalyticsSchemaEntry(
		'backups.restoreWorkspaceFrom',
	),
	'columns.create': zohoanalyticsSchemaEntry('columns.create'),
	'columns.delete': zohoanalyticsSchemaEntry('columns.delete'),
	'columns.getDependents': zohoanalyticsSchemaEntry('columns.getDependents'),
	'columns.hide': zohoanalyticsSchemaEntry('columns.hide'),
	'columns.reorder': zohoanalyticsSchemaEntry('columns.reorder'),
	'columns.show': zohoanalyticsSchemaEntry('columns.show'),
	'columns.sortDataBy': zohoanalyticsSchemaEntry('columns.sortDataBy'),
	'columns.update': zohoanalyticsSchemaEntry('columns.update'),
	'connections.getDatasources': zohoanalyticsSchemaEntry(
		'connections.getDatasources',
	),
	'connections.getLastImportDetails': zohoanalyticsSchemaEntry(
		'connections.getLastImportDetails',
	),
	'connections.refetchDatasource': zohoanalyticsSchemaEntry(
		'connections.refetchDatasource',
	),
	'connections.syncDatasource': zohoanalyticsSchemaEntry(
		'connections.syncDatasource',
	),
	'connections.updateDatasource': zohoanalyticsSchemaEntry(
		'connections.updateDatasource',
	),
	'dashboards.create': zohoanalyticsSchemaEntry('dashboards.create'),
	'dashboards.getMetadata': zohoanalyticsSchemaEntry('dashboards.getMetadata'),
	'dashboards.update': zohoanalyticsSchemaEntry('dashboards.update'),
	'domains.disableDomainWorkspace': zohoanalyticsSchemaEntry(
		'domains.disableDomainWorkspace',
	),
	'domains.enableDomainWorkspace': zohoanalyticsSchemaEntry(
		'domains.enableDomainWorkspace',
	),
	'emailSchedules.changeEmailScheduleStatus': zohoanalyticsSchemaEntry(
		'emailSchedules.changeEmailScheduleStatus',
	),
	'emailSchedules.create': zohoanalyticsSchemaEntry('emailSchedules.create'),
	'emailSchedules.delete': zohoanalyticsSchemaEntry('emailSchedules.delete'),
	'emailSchedules.list': zohoanalyticsSchemaEntry('emailSchedules.list'),
	'emailSchedules.triggerEmailSchedule': zohoanalyticsSchemaEntry(
		'emailSchedules.triggerEmailSchedule',
	),
	'emailSchedules.update': zohoanalyticsSchemaEntry('emailSchedules.update'),
	'embeds.getUrl': zohoanalyticsSchemaEntry('embeds.getUrl'),
	'exportJobs.createSQLQuery': zohoanalyticsSchemaEntry(
		'exportJobs.createSQLQuery',
	),
	'exportJobs.createViewId': zohoanalyticsSchemaEntry(
		'exportJobs.createViewId',
	),
	'exportJobs.downloadExportedData': zohoanalyticsSchemaEntry(
		'exportJobs.downloadExportedData',
	),
	'exportJobs.getDetails': zohoanalyticsSchemaEntry('exportJobs.getDetails'),
	'exports.exportDataView': zohoanalyticsSchemaEntry('exports.exportDataView'),
	'folders.changeFolderHierarchy': zohoanalyticsSchemaEntry(
		'folders.changeFolderHierarchy',
	),
	'folders.changeFolderPosition': zohoanalyticsSchemaEntry(
		'folders.changeFolderPosition',
	),
	'folders.create': zohoanalyticsSchemaEntry('folders.create'),
	'folders.delete': zohoanalyticsSchemaEntry('folders.delete'),
	'folders.list': zohoanalyticsSchemaEntry('folders.list'),
	'folders.makeDefault': zohoanalyticsSchemaEntry('folders.makeDefault'),
	'folders.moveViewsTo': zohoanalyticsSchemaEntry('folders.moveViewsTo'),
	'folders.update': zohoanalyticsSchemaEntry('folders.update'),
	'formulaColumns.copyFormulas': zohoanalyticsSchemaEntry(
		'formulaColumns.copyFormulas',
	),
	'formulaColumns.create': zohoanalyticsSchemaEntry('formulaColumns.create'),
	'formulaColumns.delete': zohoanalyticsSchemaEntry('formulaColumns.delete'),
	'formulaColumns.getCustomFormulaList': zohoanalyticsSchemaEntry(
		'formulaColumns.getCustomFormulaList',
	),
	'formulaColumns.update': zohoanalyticsSchemaEntry('formulaColumns.update'),
	'formulas.addAggregate': zohoanalyticsSchemaEntry('formulas.addAggregate'),
	'formulas.deleteAggregate': zohoanalyticsSchemaEntry(
		'formulas.deleteAggregate',
	),
	'formulas.editAggregate': zohoanalyticsSchemaEntry('formulas.editAggregate'),
	'formulas.getAggregateFormulaDependents': zohoanalyticsSchemaEntry(
		'formulas.getAggregateFormulaDependents',
	),
	'formulas.getAggregateFormulaList': zohoanalyticsSchemaEntry(
		'formulas.getAggregateFormulaList',
	),
	'formulas.getAggregateFormulaValue': zohoanalyticsSchemaEntry(
		'formulas.getAggregateFormulaValue',
	),
	'formulas.getAggregateFormulasInWorkspace': zohoanalyticsSchemaEntry(
		'formulas.getAggregateFormulasInWorkspace',
	),
	'groups.addMembers': zohoanalyticsSchemaEntry('groups.addMembers'),
	'groups.create': zohoanalyticsSchemaEntry('groups.create'),
	'groups.delete': zohoanalyticsSchemaEntry('groups.delete'),
	'groups.getDetails': zohoanalyticsSchemaEntry('groups.getDetails'),
	'groups.list': zohoanalyticsSchemaEntry('groups.list'),
	'groups.removeMembers': zohoanalyticsSchemaEntry('groups.removeMembers'),
	'groups.update': zohoanalyticsSchemaEntry('groups.update'),
	'importJobs.batchImportExistingTable': zohoanalyticsSchemaEntry(
		'importJobs.batchImportExistingTable',
	),
	'importJobs.batchImportNewTable': zohoanalyticsSchemaEntry(
		'importJobs.batchImportNewTable',
	),
	'importJobs.createExistingTable': zohoanalyticsSchemaEntry(
		'importJobs.createExistingTable',
	),
	'importJobs.createNewTable': zohoanalyticsSchemaEntry(
		'importJobs.createNewTable',
	),
	'importJobs.getDetails': zohoanalyticsSchemaEntry('importJobs.getDetails'),
	'imports.importDataExistingTable': zohoanalyticsSchemaEntry(
		'imports.importDataExistingTable',
	),
	'imports.importDataNewTable': zohoanalyticsSchemaEntry(
		'imports.importDataNewTable',
	),
	'linkedWorkspaces.create': zohoanalyticsSchemaEntry(
		'linkedWorkspaces.create',
	),
	'linkedWorkspaces.getForMasterWorkspace': zohoanalyticsSchemaEntry(
		'linkedWorkspaces.getForMasterWorkspace',
	),
	'linkedWorkspaces.getForOrganization': zohoanalyticsSchemaEntry(
		'linkedWorkspaces.getForOrganization',
	),
	'linkedWorkspaces.getLinkableWorkspaces': zohoanalyticsSchemaEntry(
		'linkedWorkspaces.getLinkableWorkspaces',
	),
	'linkedWorkspaces.getSyncDetails': zohoanalyticsSchemaEntry(
		'linkedWorkspaces.getSyncDetails',
	),
	'linkedWorkspaces.getWorkspaceLinkingCompatibility': zohoanalyticsSchemaEntry(
		'linkedWorkspaces.getWorkspaceLinkingCompatibility',
	),
	'linkedWorkspaces.linkWorkspaces': zohoanalyticsSchemaEntry(
		'linkedWorkspaces.linkWorkspaces',
	),
	'linkedWorkspaces.unlinkWorkspaces': zohoanalyticsSchemaEntry(
		'linkedWorkspaces.unlinkWorkspaces',
	),
	'lookups.create': zohoanalyticsSchemaEntry('lookups.create'),
	'lookups.delete': zohoanalyticsSchemaEntry('lookups.delete'),
	'organizationResources.listDashboards': zohoanalyticsSchemaEntry(
		'organizationResources.listDashboards',
	),
	'organizationResources.listRecentItems': zohoanalyticsSchemaEntry(
		'organizationResources.listRecentItems',
	),
	'organizationResources.listWorkspaces': zohoanalyticsSchemaEntry(
		'organizationResources.listWorkspaces',
	),
	'organizations.getMetaDetails': zohoanalyticsSchemaEntry(
		'organizations.getMetaDetails',
	),
	'organizations.getResourceDetails': zohoanalyticsSchemaEntry(
		'organizations.getResourceDetails',
	),
	'organizations.getSubscriptionDetails': zohoanalyticsSchemaEntry(
		'organizations.getSubscriptionDetails',
	),
	'organizations.list': zohoanalyticsSchemaEntry('organizations.list'),
	'publishing.createPrivateUrl': zohoanalyticsSchemaEntry(
		'publishing.createPrivateUrl',
	),
	'publishing.getPrivateUrl': zohoanalyticsSchemaEntry(
		'publishing.getPrivateUrl',
	),
	'publishing.getPublishConfigurations': zohoanalyticsSchemaEntry(
		'publishing.getPublishConfigurations',
	),
	'publishing.makeViewsPublic': zohoanalyticsSchemaEntry(
		'publishing.makeViewsPublic',
	),
	'publishing.removePrivateAccess': zohoanalyticsSchemaEntry(
		'publishing.removePrivateAccess',
	),
	'publishing.removePublicPermission': zohoanalyticsSchemaEntry(
		'publishing.removePublicPermission',
	),
	'publishing.updatePublishConfigurations': zohoanalyticsSchemaEntry(
		'publishing.updatePublishConfigurations',
	),
	'queryTables.create': zohoanalyticsSchemaEntry('queryTables.create'),
	'queryTables.getDetails': zohoanalyticsSchemaEntry('queryTables.getDetails'),
	'queryTables.list': zohoanalyticsSchemaEntry('queryTables.list'),
	'queryTables.update': zohoanalyticsSchemaEntry('queryTables.update'),
	'reports.create': zohoanalyticsSchemaEntry('reports.create'),
	'reports.getMetadata': zohoanalyticsSchemaEntry('reports.getMetadata'),
	'reports.update': zohoanalyticsSchemaEntry('reports.update'),
	'roles.createCustom': zohoanalyticsSchemaEntry('roles.createCustom'),
	'roles.deleteCustom': zohoanalyticsSchemaEntry('roles.deleteCustom'),
	'roles.getCustom': zohoanalyticsSchemaEntry('roles.getCustom'),
	'roles.updateCustom': zohoanalyticsSchemaEntry('roles.updateCustom'),
	'rows.create': zohoanalyticsSchemaEntry('rows.create'),
	'rows.deleteMany': zohoanalyticsSchemaEntry('rows.deleteMany'),
	'rows.updateMany': zohoanalyticsSchemaEntry('rows.updateMany'),
	'security.getOrgAccessRestrictions': zohoanalyticsSchemaEntry(
		'security.getOrgAccessRestrictions',
	),
	'security.getWorkspaceAccessRestrictions': zohoanalyticsSchemaEntry(
		'security.getWorkspaceAccessRestrictions',
	),
	'security.updateOrgAccessRestrictions': zohoanalyticsSchemaEntry(
		'security.updateOrgAccessRestrictions',
	),
	'security.updateWorkspaceAccessRestrictions': zohoanalyticsSchemaEntry(
		'security.updateWorkspaceAccessRestrictions',
	),
	'shares.delete': zohoanalyticsSchemaEntry('shares.delete'),
	'shares.getSharedDetailsForViews': zohoanalyticsSchemaEntry(
		'shares.getSharedDetailsForViews',
	),
	'shares.getUserPermissions': zohoanalyticsSchemaEntry(
		'shares.getUserPermissions',
	),
	'shares.getWorkspaceSharedDetails': zohoanalyticsSchemaEntry(
		'shares.getWorkspaceSharedDetails',
	),
	'shares.shareViews': zohoanalyticsSchemaEntry('shares.shareViews'),
	'shares.updateSharedDetailsForView': zohoanalyticsSchemaEntry(
		'shares.updateSharedDetailsForView',
	),
	'slideshows.create': zohoanalyticsSchemaEntry('slideshows.create'),
	'slideshows.delete': zohoanalyticsSchemaEntry('slideshows.delete'),
	'slideshows.getDetails': zohoanalyticsSchemaEntry('slideshows.getDetails'),
	'slideshows.getUrl': zohoanalyticsSchemaEntry('slideshows.getUrl'),
	'slideshows.list': zohoanalyticsSchemaEntry('slideshows.list'),
	'slideshows.update': zohoanalyticsSchemaEntry('slideshows.update'),
	'tables.create': zohoanalyticsSchemaEntry('tables.create'),
	'tables.getMetadata': zohoanalyticsSchemaEntry('tables.getMetadata'),
	'tags.addToView': zohoanalyticsSchemaEntry('tags.addToView'),
	'tags.addToViews': zohoanalyticsSchemaEntry('tags.addToViews'),
	'tags.create': zohoanalyticsSchemaEntry('tags.create'),
	'tags.delete': zohoanalyticsSchemaEntry('tags.delete'),
	'tags.getTaggedViews': zohoanalyticsSchemaEntry('tags.getTaggedViews'),
	'tags.getView': zohoanalyticsSchemaEntry('tags.getView'),
	'tags.list': zohoanalyticsSchemaEntry('tags.list'),
	'tags.removeFromView': zohoanalyticsSchemaEntry('tags.removeFromView'),
	'tags.removeFromViews': zohoanalyticsSchemaEntry('tags.removeFromViews'),
	'tags.update': zohoanalyticsSchemaEntry('tags.update'),
	'trash.deleteTrashView': zohoanalyticsSchemaEntry('trash.deleteTrashView'),
	'trash.getViews': zohoanalyticsSchemaEntry('trash.getViews'),
	'trash.restoreTrashView': zohoanalyticsSchemaEntry('trash.restoreTrashView'),
	'users.changeUserRole': zohoanalyticsSchemaEntry('users.changeUserRole'),
	'users.create': zohoanalyticsSchemaEntry('users.create'),
	'users.deActivate': zohoanalyticsSchemaEntry('users.deActivate'),
	'users.delete': zohoanalyticsSchemaEntry('users.delete'),
	'users.getOrgAdmins': zohoanalyticsSchemaEntry('users.getOrgAdmins'),
	'users.list': zohoanalyticsSchemaEntry('users.list'),
	'users.update': zohoanalyticsSchemaEntry('users.update'),
	'variables.create': zohoanalyticsSchemaEntry('variables.create'),
	'variables.delete': zohoanalyticsSchemaEntry('variables.delete'),
	'variables.getDetails': zohoanalyticsSchemaEntry('variables.getDetails'),
	'variables.list': zohoanalyticsSchemaEntry('variables.list'),
	'variables.update': zohoanalyticsSchemaEntry('variables.update'),
	'viewPreferences.addFavoriteView': zohoanalyticsSchemaEntry(
		'viewPreferences.addFavoriteView',
	),
	'viewPreferences.removeFavoriteView': zohoanalyticsSchemaEntry(
		'viewPreferences.removeFavoriteView',
	),
	'views.create': zohoanalyticsSchemaEntry('views.create'),
	'views.createSimilar': zohoanalyticsSchemaEntry('views.createSimilar'),
	'views.delete': zohoanalyticsSchemaEntry('views.delete'),
	'views.getDependents': zohoanalyticsSchemaEntry('views.getDependents'),
	'views.getDetails': zohoanalyticsSchemaEntry('views.getDetails'),
	'views.getUrl': zohoanalyticsSchemaEntry('views.getUrl'),
	'views.list': zohoanalyticsSchemaEntry('views.list'),
	'views.saveAs': zohoanalyticsSchemaEntry('views.saveAs'),
	'views.update': zohoanalyticsSchemaEntry('views.update'),
	'workspacePreferences.addDefaultWorkspace': zohoanalyticsSchemaEntry(
		'workspacePreferences.addDefaultWorkspace',
	),
	'workspacePreferences.addFavoriteWorkspace': zohoanalyticsSchemaEntry(
		'workspacePreferences.addFavoriteWorkspace',
	),
	'workspacePreferences.removeDefaultWorkspace': zohoanalyticsSchemaEntry(
		'workspacePreferences.removeDefaultWorkspace',
	),
	'workspacePreferences.removeFavoriteWorkspace': zohoanalyticsSchemaEntry(
		'workspacePreferences.removeFavoriteWorkspace',
	),
	'workspaceUsers.addWorkspaceAdmins': zohoanalyticsSchemaEntry(
		'workspaceUsers.addWorkspaceAdmins',
	),
	'workspaceUsers.changeWorkspaceUsersRole': zohoanalyticsSchemaEntry(
		'workspaceUsers.changeWorkspaceUsersRole',
	),
	'workspaceUsers.changeWorkspaceUsersStatus': zohoanalyticsSchemaEntry(
		'workspaceUsers.changeWorkspaceUsersStatus',
	),
	'workspaceUsers.create': zohoanalyticsSchemaEntry('workspaceUsers.create'),
	'workspaceUsers.delete': zohoanalyticsSchemaEntry('workspaceUsers.delete'),
	'workspaceUsers.getWorkspaceAdmins': zohoanalyticsSchemaEntry(
		'workspaceUsers.getWorkspaceAdmins',
	),
	'workspaceUsers.list': zohoanalyticsSchemaEntry('workspaceUsers.list'),
	'workspaceUsers.removeWorkspaceAdmins': zohoanalyticsSchemaEntry(
		'workspaceUsers.removeWorkspaceAdmins',
	),
	'workspaces.copyWorkspace': zohoanalyticsSchemaEntry(
		'workspaces.copyWorkspace',
	),
	'workspaces.create': zohoanalyticsSchemaEntry('workspaces.create'),
	'workspaces.delete': zohoanalyticsSchemaEntry('workspaces.delete'),
	'workspaces.exportAsTemplate': zohoanalyticsSchemaEntry(
		'workspaces.exportAsTemplate',
	),
	'workspaces.get': zohoanalyticsSchemaEntry('workspaces.get'),
	'workspaces.revealSecretKey': zohoanalyticsSchemaEntry(
		'workspaces.revealSecretKey',
	),
	'workspaces.update': zohoanalyticsSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof zohoanalyticsEndpointsNested>;

export const zohoanalyticsEndpointMeta = {
	'alerts.changeAlertStatus': {
		riskLevel: 'destructive',
		description: 'Change Alert Status.',
	},
	'alerts.create': {
		riskLevel: 'destructive',
		description: 'Create Alert in Zoho Analytics.',
	},
	'alerts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Alerts in Zoho Analytics.',
	},
	'alerts.getConfiguration': {
		riskLevel: 'read',
		description: 'Get Alert Configuration.',
	},
	'alerts.getEvents': {
		riskLevel: 'read',
		description: 'Get Alert Events in Zoho Analytics.',
	},
	'alerts.getViewMetadataFor': {
		riskLevel: 'read',
		description: 'Get View Metadata For Alert.',
	},
	'alerts.listByView': {
		riskLevel: 'read',
		description: 'Get Alerts In View in Zoho Analytics.',
	},
	'alerts.listByWorkspace': {
		riskLevel: 'read',
		description: 'Get Alerts In Workspace.',
	},
	'alerts.run': {
		riskLevel: 'destructive',
		description: 'Run Alert in Zoho Analytics.',
	},
	'alerts.update': {
		riskLevel: 'destructive',
		description: 'Update Alert in Zoho Analytics.',
	},
	'autoAnalysis.autoAnalyseColumn': {
		riskLevel: 'write',
		description: 'Auto Analyse Column.',
	},
	'autoAnalysis.autoAnalyseView': {
		riskLevel: 'write',
		description: 'Auto Analyse View in Zoho Analytics.',
	},
	'autoMl.autoMLWhatIfAnalysis': {
		riskLevel: 'write',
		description: 'AutoML What If Analysis.',
	},
	'autoMl.createAnalysis': {
		riskLevel: 'destructive',
		description: 'Create AutoML Analysis.',
	},
	'autoMl.createAnalysisDeployment': {
		riskLevel: 'destructive',
		description: 'Create AutoML Analysis Deployment.',
	},
	'autoMl.deleteAutoMLAnalysis': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete AutoML Analysis.',
	},
	'autoMl.deleteAutoMLAnalysisModel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete AutoML Analysis Model.',
	},
	'autoMl.deleteAutoMLAnalysisModelDeployment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete AutoML Analysis Model Deployment.',
	},
	'autoMl.getAnalysisDetails': {
		riskLevel: 'read',
		description: 'Get AutoML Analysis Details.',
	},
	'autoMl.getAnalysisInOrg': {
		riskLevel: 'read',
		description: 'Get AutoML Analysis In Org.',
	},
	'autoMl.getAnalysisInWorkspace': {
		riskLevel: 'read',
		description: 'Get AutoML Analysis In Workspace.',
	},
	'autoMl.getDeploymentsForModel': {
		riskLevel: 'read',
		description: 'Get Deployments For A Model.',
	},
	'autoMl.runAnalysis': {
		riskLevel: 'write',
		description: 'Run AutoML Analysis.',
	},
	'backups.backupWorkspaceNow': {
		riskLevel: 'destructive',
		description: 'Backup Workspace Now.',
	},
	'backups.downloadWorkspace': {
		riskLevel: 'read',
		description: 'Download Workspace Backup.',
	},
	'backups.getWorkspace': {
		riskLevel: 'read',
		description: 'Get Workspace Backups.',
	},
	'backups.getWorkspaceBackupStatus': {
		riskLevel: 'read',
		description: 'Get Workspace Backup Status.',
	},
	'backups.getWorkspaceRestoreStatus': {
		riskLevel: 'read',
		description: 'Get Workspace Restore Status.',
	},
	'backups.restoreWorkspaceFrom': {
		riskLevel: 'destructive',
		description: 'Restore Workspace from Backup.',
	},
	'columns.create': {
		riskLevel: 'write',
		description: 'Add Column in Zoho Analytics.',
	},
	'columns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Column in Zoho Analytics.',
	},
	'columns.getDependents': {
		riskLevel: 'read',
		description: 'Get Column Dependents.',
	},
	'columns.hide': {
		riskLevel: 'write',
		description: 'Hide Columns in Zoho Analytics.',
	},
	'columns.reorder': {
		riskLevel: 'write',
		description: 'Reorder Columns in Zoho Analytics.',
	},
	'columns.show': {
		riskLevel: 'write',
		description: 'Show Columns in Zoho Analytics.',
	},
	'columns.sortDataBy': {
		riskLevel: 'write',
		description: 'Sort Data by Columns.',
	},
	'columns.update': {
		riskLevel: 'write',
		description: 'Rename Column in Zoho Analytics.',
	},
	'connections.getDatasources': {
		riskLevel: 'read',
		description: 'Get Datasources in Zoho Analytics.',
	},
	'connections.getLastImportDetails': {
		riskLevel: 'read',
		description: 'Get Last Import Details.',
	},
	'connections.refetchDatasource': {
		riskLevel: 'write',
		description: 'Refetch Data in Zoho Analytics.',
	},
	'connections.syncDatasource': {
		riskLevel: 'write',
		description: 'Sync Data in Zoho Analytics.',
	},
	'connections.updateDatasource': {
		riskLevel: 'write',
		description: 'Update Datasource Connection.',
	},
	'dashboards.create': {
		riskLevel: 'write',
		description: 'Create Dashboard in Zoho Analytics.',
	},
	'dashboards.getMetadata': {
		riskLevel: 'read',
		description: 'Read Dashboard Metadata.',
	},
	'dashboards.update': {
		riskLevel: 'write',
		description: 'Update Dashboard in Zoho Analytics.',
	},
	'domains.disableDomainWorkspace': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable Workspace for Domain Access.',
	},
	'domains.enableDomainWorkspace': {
		riskLevel: 'write',
		description: 'Enable Workspace for Domain Access.',
	},
	'emailSchedules.changeEmailScheduleStatus': {
		riskLevel: 'destructive',
		description: 'Change Email Schedule Status.',
	},
	'emailSchedules.create': {
		riskLevel: 'destructive',
		description: 'Create Email Schedule.',
	},
	'emailSchedules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Email Schedule.',
	},
	'emailSchedules.list': {
		riskLevel: 'read',
		description: 'Get Email Schedules.',
	},
	'emailSchedules.triggerEmailSchedule': {
		riskLevel: 'destructive',
		description: 'Trigger Email Schedule.',
	},
	'emailSchedules.update': {
		riskLevel: 'destructive',
		description: 'Update Email Schedule.',
	},
	'embeds.getUrl': {
		riskLevel: 'read',
		description: 'Get Embed URL in Zoho Analytics.',
	},
	'exportJobs.createSQLQuery': {
		riskLevel: 'read',
		description: 'Create Export Job using SQL Query.',
	},
	'exportJobs.createViewId': {
		riskLevel: 'read',
		description: 'Create Export Job using View ID.',
	},
	'exportJobs.downloadExportedData': {
		riskLevel: 'read',
		description: 'Download Exported Data.',
	},
	'exportJobs.getDetails': {
		riskLevel: 'read',
		description: 'Get Export Job Details.',
	},
	'exports.exportDataView': {
		riskLevel: 'read',
		description: 'Export Data from a View.',
	},
	'folders.changeFolderHierarchy': {
		riskLevel: 'write',
		description: 'Change Folder Hierarchy.',
	},
	'folders.changeFolderPosition': {
		riskLevel: 'write',
		description: 'Change Folder Position.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Create Folder in Zoho Analytics.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Folder in Zoho Analytics.',
	},
	'folders.list': {
		riskLevel: 'read',
		description: 'Get Folder List in Zoho Analytics.',
	},
	'folders.makeDefault': {
		riskLevel: 'write',
		description: 'Make Default Folder.',
	},
	'folders.moveViewsTo': {
		riskLevel: 'write',
		description: 'Move Views To Folder.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Rename Folder in Zoho Analytics.',
	},
	'formulaColumns.copyFormulas': {
		riskLevel: 'write',
		description: 'Copy Custom Formulas.',
	},
	'formulaColumns.create': {
		riskLevel: 'write',
		description: 'Add Custom Formula in Zoho Analytics.',
	},
	'formulaColumns.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Formula.',
	},
	'formulaColumns.getCustomFormulaList': {
		riskLevel: 'read',
		description: 'Get Custom Formulas.',
	},
	'formulaColumns.update': {
		riskLevel: 'write',
		description: 'Edit Custom Formula.',
	},
	'formulas.addAggregate': {
		riskLevel: 'write',
		description: 'Add Aggregate Formula.',
	},
	'formulas.deleteAggregate': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Aggregate Formula.',
	},
	'formulas.editAggregate': {
		riskLevel: 'write',
		description: 'Edit Aggregate Formula.',
	},
	'formulas.getAggregateFormulaDependents': {
		riskLevel: 'read',
		description: 'Get Aggregate Formula Dependents.',
	},
	'formulas.getAggregateFormulaList': {
		riskLevel: 'read',
		description: 'Get Aggregate Formula.',
	},
	'formulas.getAggregateFormulaValue': {
		riskLevel: 'read',
		description: 'Get Aggregate Formula Value.',
	},
	'formulas.getAggregateFormulasInWorkspace': {
		riskLevel: 'read',
		description: 'Get Unified Metrics in Workspace.',
	},
	'groups.addMembers': {
		riskLevel: 'write',
		description: 'Add Group Members in Zoho Analytics.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Create Group in Zoho Analytics.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Group in Zoho Analytics.',
	},
	'groups.getDetails': {
		riskLevel: 'read',
		description: 'Get Group Details in Zoho Analytics.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'Get Group List in Zoho Analytics.',
	},
	'groups.removeMembers': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Group Members.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Rename Group in Zoho Analytics.',
	},
	'importJobs.batchImportExistingTable': {
		riskLevel: 'write',
		description: 'Batch Import Data into Existing Table.',
	},
	'importJobs.batchImportNewTable': {
		riskLevel: 'write',
		description: 'Batch Import Data into New Table.',
	},
	'importJobs.createExistingTable': {
		riskLevel: 'write',
		description: 'Create Import Job for an Existing Table.',
	},
	'importJobs.createNewTable': {
		riskLevel: 'write',
		description: 'Create Import Job for a New Table.',
	},
	'importJobs.getDetails': {
		riskLevel: 'read',
		description: 'Get Import Job Details.',
	},
	'imports.importDataExistingTable': {
		riskLevel: 'write',
		description: 'Import Data into an Existing Table.',
	},
	'imports.importDataNewTable': {
		riskLevel: 'write',
		description: 'Import Data into a New Table.',
	},
	'linkedWorkspaces.create': {
		riskLevel: 'write',
		description: 'Sync Linked Workspaces.',
	},
	'linkedWorkspaces.getForMasterWorkspace': {
		riskLevel: 'read',
		description: 'Get Linked Workspaces For Master Workspace.',
	},
	'linkedWorkspaces.getForOrganization': {
		riskLevel: 'read',
		description: 'Get Linked Workspaces For Organization.',
	},
	'linkedWorkspaces.getLinkableWorkspaces': {
		riskLevel: 'read',
		description: 'Get Linkable Workspaces.',
	},
	'linkedWorkspaces.getSyncDetails': {
		riskLevel: 'read',
		description: 'Get Linked Workspace Sync Details.',
	},
	'linkedWorkspaces.getWorkspaceLinkingCompatibility': {
		riskLevel: 'read',
		description: 'Get Workspace Linking Compatibility.',
	},
	'linkedWorkspaces.linkWorkspaces': {
		riskLevel: 'write',
		description: 'Link Workspaces in Zoho Analytics.',
	},
	'linkedWorkspaces.unlinkWorkspaces': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unlink Workspaces in Zoho Analytics.',
	},
	'lookups.create': {
		riskLevel: 'write',
		description: 'Add Lookup in Zoho Analytics.',
	},
	'lookups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Lookup in Zoho Analytics.',
	},
	'organizationResources.listDashboards': {
		riskLevel: 'read',
		description: 'Get Org Dashboards in Zoho Analytics.',
	},
	'organizationResources.listRecentItems': {
		riskLevel: 'read',
		description: 'Get Org Recent Items.',
	},
	'organizationResources.listWorkspaces': {
		riskLevel: 'read',
		description: 'Get Org Workspaces in Zoho Analytics.',
	},
	'organizations.getMetaDetails': {
		riskLevel: 'read',
		description: 'Get Meta Details From Name.',
	},
	'organizations.getResourceDetails': {
		riskLevel: 'read',
		description: 'Get Resource Details.',
	},
	'organizations.getSubscriptionDetails': {
		riskLevel: 'read',
		description: 'Get Subscription Details.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description: 'List organizations the authenticated user can access.',
	},
	'publishing.createPrivateUrl': {
		riskLevel: 'write',
		description: 'Create Private URL in Zoho Analytics.',
	},
	'publishing.getPrivateUrl': {
		riskLevel: 'read',
		description: 'Get Private URL in Zoho Analytics.',
	},
	'publishing.getPublishConfigurations': {
		riskLevel: 'read',
		description: 'Get Publish Configurations.',
	},
	'publishing.makeViewsPublic': {
		riskLevel: 'write',
		description: 'Make Views Public in Zoho Analytics.',
	},
	'publishing.removePrivateAccess': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Private Access.',
	},
	'publishing.removePublicPermission': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Public Permission.',
	},
	'publishing.updatePublishConfigurations': {
		riskLevel: 'destructive',
		description: 'Update Publish Configurations.',
	},
	'queryTables.create': {
		riskLevel: 'write',
		description: 'Create Query Table in Zoho Analytics.',
	},
	'queryTables.getDetails': {
		riskLevel: 'read',
		description: 'Get Query Table Details.',
	},
	'queryTables.list': {
		riskLevel: 'read',
		description: 'Get Query Tables in Zoho Analytics.',
	},
	'queryTables.update': {
		riskLevel: 'write',
		description: 'Edit Query Table in Zoho Analytics.',
	},
	'reports.create': {
		riskLevel: 'write',
		description: 'Create Report in Zoho Analytics.',
	},
	'reports.getMetadata': {
		riskLevel: 'read',
		description: 'Read Report Metadata.',
	},
	'reports.update': {
		riskLevel: 'write',
		description: 'Update Report in Zoho Analytics.',
	},
	'roles.createCustom': {
		riskLevel: 'write',
		description: 'Create Custom Role in Zoho Analytics.',
	},
	'roles.deleteCustom': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Custom Role in Zoho Analytics.',
	},
	'roles.getCustom': {
		riskLevel: 'read',
		description: 'Get Custom Roles in Zoho Analytics.',
	},
	'roles.updateCustom': {
		riskLevel: 'write',
		description: 'Update Custom Role in Zoho Analytics.',
	},
	'rows.create': {
		riskLevel: 'write',
		description: 'Add Row in Zoho Analytics.',
	},
	'rows.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Row in Zoho Analytics.',
	},
	'rows.updateMany': {
		riskLevel: 'write',
		description: 'Update Rows in Zoho Analytics.',
	},
	'security.getOrgAccessRestrictions': {
		riskLevel: 'read',
		description: 'Get Org Access Restrictions.',
	},
	'security.getWorkspaceAccessRestrictions': {
		riskLevel: 'read',
		description: 'Get Workspace Access Restrictions.',
	},
	'security.updateOrgAccessRestrictions': {
		riskLevel: 'destructive',
		description: 'Update Org Access Restrictions.',
	},
	'security.updateWorkspaceAccessRestrictions': {
		riskLevel: 'destructive',
		description: 'Update Workspace Access Restrictions.',
	},
	'shares.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Share in Zoho Analytics.',
	},
	'shares.getSharedDetailsForViews': {
		riskLevel: 'read',
		description: 'Get Shared Details For Views.',
	},
	'shares.getUserPermissions': {
		riskLevel: 'read',
		description: 'Get User Permissions.',
	},
	'shares.getWorkspaceSharedDetails': {
		riskLevel: 'read',
		description: 'Get Workspace Shared Details.',
	},
	'shares.shareViews': {
		riskLevel: 'destructive',
		description: 'Share Views in Zoho Analytics.',
	},
	'shares.updateSharedDetailsForView': {
		riskLevel: 'destructive',
		description: 'Update Shared Details For View.',
	},
	'slideshows.create': {
		riskLevel: 'write',
		description: 'Create Slideshow in Zoho Analytics.',
	},
	'slideshows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Slideshow in Zoho Analytics.',
	},
	'slideshows.getDetails': {
		riskLevel: 'read',
		description: 'Get Slideshow Details.',
	},
	'slideshows.getUrl': {
		riskLevel: 'read',
		description: 'Get Slideshow URL in Zoho Analytics.',
	},
	'slideshows.list': {
		riskLevel: 'read',
		description: 'Get Slideshows in Zoho Analytics.',
	},
	'slideshows.update': {
		riskLevel: 'write',
		description: 'Update Slideshow in Zoho Analytics.',
	},
	'tables.create': {
		riskLevel: 'write',
		description: 'Create Table in Zoho Analytics.',
	},
	'tables.getMetadata': {
		riskLevel: 'read',
		description: 'Get Table Metadata in Zoho Analytics.',
	},
	'tags.addToView': {
		riskLevel: 'write',
		description: 'Add Multiple Tags To View.',
	},
	'tags.addToViews': {
		riskLevel: 'write',
		description: 'Add Tag To Multiple Views.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create Tag in Zoho Analytics.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Tag in Zoho Analytics.',
	},
	'tags.getTaggedViews': {
		riskLevel: 'read',
		description: 'Get Tagged Views in Zoho Analytics.',
	},
	'tags.getView': {
		riskLevel: 'read',
		description: 'Get View Tags in Zoho Analytics.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'Get Tags List in Zoho Analytics.',
	},
	'tags.removeFromView': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Multiple Tags From View.',
	},
	'tags.removeFromViews': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Tag From Multiple Views.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update Tag in Zoho Analytics.',
	},
	'trash.deleteTrashView': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Trash View in Zoho Analytics.',
	},
	'trash.getViews': {
		riskLevel: 'read',
		description: 'Get Trash Views in Zoho Analytics.',
	},
	'trash.restoreTrashView': {
		riskLevel: 'write',
		description: 'Restore Trash View in Zoho Analytics.',
	},
	'users.changeUserRole': {
		riskLevel: 'write',
		description: 'Change User Role in Zoho Analytics.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Add Users in Zoho Analytics.',
	},
	'users.deActivate': {
		riskLevel: 'write',
		description: 'Deactivate Users in Zoho Analytics.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Users in Zoho Analytics.',
	},
	'users.getOrgAdmins': {
		riskLevel: 'read',
		description: 'Get Org Admins in Zoho Analytics.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Get Users in Zoho Analytics.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Activate Users in Zoho Analytics.',
	},
	'variables.create': {
		riskLevel: 'write',
		description: 'Create Variable in Zoho Analytics.',
	},
	'variables.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Variable in Zoho Analytics.',
	},
	'variables.getDetails': {
		riskLevel: 'read',
		description: 'Get Variable Details.',
	},
	'variables.list': {
		riskLevel: 'read',
		description: 'Get Variables in Zoho Analytics.',
	},
	'variables.update': {
		riskLevel: 'write',
		description: 'Edit Variable in Zoho Analytics.',
	},
	'viewPreferences.addFavoriteView': {
		riskLevel: 'write',
		description: 'Add Favorite View in Zoho Analytics.',
	},
	'viewPreferences.removeFavoriteView': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Favorite View.',
	},
	'views.create': {
		riskLevel: 'write',
		description: 'Copy Views in Zoho Analytics.',
	},
	'views.createSimilar': {
		riskLevel: 'write',
		description: 'Create Similar Views.',
	},
	'views.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete View in Zoho Analytics.',
	},
	'views.getDependents': {
		riskLevel: 'read',
		description: 'Get View Dependents.',
	},
	'views.getDetails': {
		riskLevel: 'read',
		description: 'Get View Details in Zoho Analytics.',
	},
	'views.getUrl': {
		riskLevel: 'read',
		description: 'Get View URL in Zoho Analytics.',
	},
	'views.list': {
		riskLevel: 'read',
		description: 'Get View List in Zoho Analytics.',
	},
	'views.saveAs': {
		riskLevel: 'write',
		description: 'Save As View in Zoho Analytics.',
	},
	'views.update': {
		riskLevel: 'write',
		description: 'Rename View in Zoho Analytics.',
	},
	'workspacePreferences.addDefaultWorkspace': {
		riskLevel: 'write',
		description: 'Add Default Workspace.',
	},
	'workspacePreferences.addFavoriteWorkspace': {
		riskLevel: 'write',
		description: 'Add Favourite Workspace.',
	},
	'workspacePreferences.removeDefaultWorkspace': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Default Workspace.',
	},
	'workspacePreferences.removeFavoriteWorkspace': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Favourite Workspace.',
	},
	'workspaceUsers.addWorkspaceAdmins': {
		riskLevel: 'write',
		description: 'Add Workspace Admins.',
	},
	'workspaceUsers.changeWorkspaceUsersRole': {
		riskLevel: 'write',
		description: 'Change Workspace Users Role.',
	},
	'workspaceUsers.changeWorkspaceUsersStatus': {
		riskLevel: 'write',
		description: 'Change Workspace Users Status.',
	},
	'workspaceUsers.create': {
		riskLevel: 'write',
		description: 'Add Workspace Users.',
	},
	'workspaceUsers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Workspace Users.',
	},
	'workspaceUsers.getWorkspaceAdmins': {
		riskLevel: 'read',
		description: 'Get Workspace Admins.',
	},
	'workspaceUsers.list': {
		riskLevel: 'read',
		description: 'Get Workspace Users.',
	},
	'workspaceUsers.removeWorkspaceAdmins': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Workspace Admins.',
	},
	'workspaces.copyWorkspace': {
		riskLevel: 'write',
		description: 'Copy Workspace in Zoho Analytics.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description: 'Create Workspace in Zoho Analytics.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Workspace in Zoho Analytics.',
	},
	'workspaces.exportAsTemplate': {
		riskLevel: 'read',
		description: 'Export as Template in Zoho Analytics.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'Get Workspace Info in Zoho Analytics.',
	},
	'workspaces.revealSecretKey': {
		riskLevel: 'destructive',
		description:
			'Reveal a workspace secret key. Regeneration disables the previous key.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description: 'Rename Workspace in Zoho Analytics.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohoanalyticsEndpointsNested
>;
