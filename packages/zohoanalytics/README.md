# @corsair-dev/zohoanalytics

Zoho Analytics API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohoanalytics
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.changeAlertStatus` | `zohoanalytics.api.alerts.changeAlertStatus` | `destructive` | Change Alert Status. |
| `alerts.create` | `zohoanalytics.api.alerts.create` | `destructive` | Create Alert in Zoho Analytics. |
| `alerts.delete` | `zohoanalytics.api.alerts.delete` | `destructive` | Delete Alerts in Zoho Analytics. |
| `alerts.getAlertConfiguration` | `zohoanalytics.api.alerts.getAlertConfiguration` | `read` | Get Alert Configuration. |
| `alerts.getAlertEvents` | `zohoanalytics.api.alerts.getAlertEvents` | `read` | Get Alert Events in Zoho Analytics. |
| `alerts.getAlertsInView` | `zohoanalytics.api.alerts.getAlertsInView` | `read` | Get Alerts In View in Zoho Analytics. |
| `alerts.getAlertsInWorkspace` | `zohoanalytics.api.alerts.getAlertsInWorkspace` | `read` | Get Alerts In Workspace. |
| `alerts.getViewMetadataFor` | `zohoanalytics.api.alerts.getViewMetadataFor` | `read` | Get View Metadata For Alert. |
| `alerts.runAlert` | `zohoanalytics.api.alerts.runAlert` | `destructive` | Run Alert in Zoho Analytics. |
| `alerts.update` | `zohoanalytics.api.alerts.update` | `destructive` | Update Alert in Zoho Analytics. |
| `autoAnalysis.autoAnalyseColumn` | `zohoanalytics.api.autoAnalysis.autoAnalyseColumn` | `write` | Auto Analyse Column. |
| `autoAnalysis.autoAnalyseView` | `zohoanalytics.api.autoAnalysis.autoAnalyseView` | `write` | Auto Analyse View in Zoho Analytics. |
| `autoMl.autoMLWhatIfAnalysis` | `zohoanalytics.api.autoMl.autoMLWhatIfAnalysis` | `write` | AutoML What If Analysis. |
| `autoMl.createAutoMLAnalysis` | `zohoanalytics.api.autoMl.createAutoMLAnalysis` | `destructive` | Create AutoML Analysis. |
| `autoMl.createAutoMLAnalysisDeployment` | `zohoanalytics.api.autoMl.createAutoMLAnalysisDeployment` | `destructive` | Create AutoML Analysis Deployment. |
| `autoMl.deleteAutoMLAnalysis` | `zohoanalytics.api.autoMl.deleteAutoMLAnalysis` | `destructive` | Delete AutoML Analysis. |
| `autoMl.deleteAutoMLAnalysisModel` | `zohoanalytics.api.autoMl.deleteAutoMLAnalysisModel` | `destructive` | Delete AutoML Analysis Model. |
| `autoMl.deleteAutoMLAnalysisModelDeployment` | `zohoanalytics.api.autoMl.deleteAutoMLAnalysisModelDeployment` | `destructive` | Delete AutoML Analysis Model Deployment. |
| `autoMl.getAutoMLAnalysisDetails` | `zohoanalytics.api.autoMl.getAutoMLAnalysisDetails` | `read` | Get AutoML Analysis Details. |
| `autoMl.getAutoMLAnalysisInOrg` | `zohoanalytics.api.autoMl.getAutoMLAnalysisInOrg` | `read` | Get AutoML Analysis In Org. |
| `autoMl.getAutoMLAnalysisInWorkspace` | `zohoanalytics.api.autoMl.getAutoMLAnalysisInWorkspace` | `read` | Get AutoML Analysis In Workspace. |
| `autoMl.getDeploymentsForModel` | `zohoanalytics.api.autoMl.getDeploymentsForModel` | `read` | Get Deployments For A Model. |
| `autoMl.runAutoMLAnalysis` | `zohoanalytics.api.autoMl.runAutoMLAnalysis` | `write` | Run AutoML Analysis. |
| `backups.backupWorkspaceNow` | `zohoanalytics.api.backups.backupWorkspaceNow` | `destructive` | Backup Workspace Now. |
| `backups.downloadWorkspace` | `zohoanalytics.api.backups.downloadWorkspace` | `read` | Download Workspace Backup. |
| `backups.getWorkspace` | `zohoanalytics.api.backups.getWorkspace` | `read` | Get Workspace Backups. |
| `backups.getWorkspaceBackupStatus` | `zohoanalytics.api.backups.getWorkspaceBackupStatus` | `read` | Get Workspace Backup Status. |
| `backups.getWorkspaceRestoreStatus` | `zohoanalytics.api.backups.getWorkspaceRestoreStatus` | `read` | Get Workspace Restore Status. |
| `backups.restoreWorkspaceFrom` | `zohoanalytics.api.backups.restoreWorkspaceFrom` | `destructive` | Restore Workspace from Backup. |
| `columns.create` | `zohoanalytics.api.columns.create` | `write` | Add Column in Zoho Analytics. |
| `columns.delete` | `zohoanalytics.api.columns.delete` | `destructive` | Delete Column in Zoho Analytics. |
| `columns.getColumnDependents` | `zohoanalytics.api.columns.getColumnDependents` | `read` | Get Column Dependents. |
| `columns.hideColumns` | `zohoanalytics.api.columns.hideColumns` | `write` | Hide Columns in Zoho Analytics. |
| `columns.reorderColumns` | `zohoanalytics.api.columns.reorderColumns` | `write` | Reorder Columns in Zoho Analytics. |
| `columns.showColumns` | `zohoanalytics.api.columns.showColumns` | `write` | Show Columns in Zoho Analytics. |
| `columns.sortDataBy` | `zohoanalytics.api.columns.sortDataBy` | `write` | Sort Data by Columns. |
| `columns.update` | `zohoanalytics.api.columns.update` | `write` | Rename Column in Zoho Analytics. |
| `connections.getDatasources` | `zohoanalytics.api.connections.getDatasources` | `read` | Get Datasources in Zoho Analytics. |
| `connections.getLastImportDetails` | `zohoanalytics.api.connections.getLastImportDetails` | `read` | Get Last Import Details. |
| `connections.refetchDatasource` | `zohoanalytics.api.connections.refetchDatasource` | `write` | Refetch Data in Zoho Analytics. |
| `connections.syncDatasource` | `zohoanalytics.api.connections.syncDatasource` | `write` | Sync Data in Zoho Analytics. |
| `connections.updateDatasource` | `zohoanalytics.api.connections.updateDatasource` | `write` | Update Datasource Connection. |
| `dashboards.create` | `zohoanalytics.api.dashboards.create` | `write` | Create Dashboard in Zoho Analytics. |
| `dashboards.getDashboardMetadata` | `zohoanalytics.api.dashboards.getDashboardMetadata` | `read` | Read Dashboard Metadata. |
| `dashboards.update` | `zohoanalytics.api.dashboards.update` | `write` | Update Dashboard in Zoho Analytics. |
| `domains.disableDomainWorkspace` | `zohoanalytics.api.domains.disableDomainWorkspace` | `destructive` | Disable Workspace for Domain Access. |
| `domains.enableDomainWorkspace` | `zohoanalytics.api.domains.enableDomainWorkspace` | `write` | Enable Workspace for Domain Access. |
| `emailSchedules.changeEmailScheduleStatus` | `zohoanalytics.api.emailSchedules.changeEmailScheduleStatus` | `destructive` | Change Email Schedule Status. |
| `emailSchedules.create` | `zohoanalytics.api.emailSchedules.create` | `destructive` | Create Email Schedule. |
| `emailSchedules.delete` | `zohoanalytics.api.emailSchedules.delete` | `destructive` | Delete Email Schedule. |
| `emailSchedules.list` | `zohoanalytics.api.emailSchedules.list` | `read` | Get Email Schedules. |
| `emailSchedules.triggerEmailSchedule` | `zohoanalytics.api.emailSchedules.triggerEmailSchedule` | `destructive` | Trigger Email Schedule. |
| `emailSchedules.update` | `zohoanalytics.api.emailSchedules.update` | `destructive` | Update Email Schedule. |
| `embeds.getEmbedUrl` | `zohoanalytics.api.embeds.getEmbedUrl` | `read` | Get Embed URL in Zoho Analytics. |
| `exportJobs.createExportJobSQLQuery` | `zohoanalytics.api.exportJobs.createExportJobSQLQuery` | `read` | Create Export Job using SQL Query. |
| `exportJobs.createExportJobViewId` | `zohoanalytics.api.exportJobs.createExportJobViewId` | `read` | Create Export Job using View ID. |
| `exportJobs.downloadExportedData` | `zohoanalytics.api.exportJobs.downloadExportedData` | `read` | Download Exported Data. |
| `exportJobs.getExportJobDetails` | `zohoanalytics.api.exportJobs.getExportJobDetails` | `read` | Get Export Job Details. |
| `exports.exportDataView` | `zohoanalytics.api.exports.exportDataView` | `read` | Export Data from a View. |
| `folders.changeFolderHierarchy` | `zohoanalytics.api.folders.changeFolderHierarchy` | `write` | Change Folder Hierarchy. |
| `folders.changeFolderPosition` | `zohoanalytics.api.folders.changeFolderPosition` | `write` | Change Folder Position. |
| `folders.create` | `zohoanalytics.api.folders.create` | `write` | Create Folder in Zoho Analytics. |
| `folders.delete` | `zohoanalytics.api.folders.delete` | `destructive` | Delete Folder in Zoho Analytics. |
| `folders.list` | `zohoanalytics.api.folders.list` | `read` | Get Folder List in Zoho Analytics. |
| `folders.makeDefault` | `zohoanalytics.api.folders.makeDefault` | `write` | Make Default Folder. |
| `folders.moveViewsTo` | `zohoanalytics.api.folders.moveViewsTo` | `write` | Move Views To Folder. |
| `folders.update` | `zohoanalytics.api.folders.update` | `write` | Rename Folder in Zoho Analytics. |
| `formulaColumns.copyFormulas` | `zohoanalytics.api.formulaColumns.copyFormulas` | `write` | Copy Custom Formulas. |
| `formulaColumns.create` | `zohoanalytics.api.formulaColumns.create` | `write` | Add Custom Formula in Zoho Analytics. |
| `formulaColumns.delete` | `zohoanalytics.api.formulaColumns.delete` | `destructive` | Delete Custom Formula. |
| `formulaColumns.getCustomFormulaList` | `zohoanalytics.api.formulaColumns.getCustomFormulaList` | `read` | Get Custom Formulas. |
| `formulaColumns.update` | `zohoanalytics.api.formulaColumns.update` | `write` | Edit Custom Formula. |
| `formulas.addAggregate` | `zohoanalytics.api.formulas.addAggregate` | `write` | Add Aggregate Formula. |
| `formulas.deleteAggregate` | `zohoanalytics.api.formulas.deleteAggregate` | `destructive` | Delete Aggregate Formula. |
| `formulas.editAggregate` | `zohoanalytics.api.formulas.editAggregate` | `write` | Edit Aggregate Formula. |
| `formulas.getAggregateFormulaDependents` | `zohoanalytics.api.formulas.getAggregateFormulaDependents` | `read` | Get Aggregate Formula Dependents. |
| `formulas.getAggregateFormulaList` | `zohoanalytics.api.formulas.getAggregateFormulaList` | `read` | Get Aggregate Formula. |
| `formulas.getAggregateFormulasInWorkspace` | `zohoanalytics.api.formulas.getAggregateFormulasInWorkspace` | `read` | Get Unified Metrics in Workspace. |
| `formulas.getAggregateFormulaValue` | `zohoanalytics.api.formulas.getAggregateFormulaValue` | `read` | Get Aggregate Formula Value. |
| `groups.addGroupMembers` | `zohoanalytics.api.groups.addGroupMembers` | `write` | Add Group Members in Zoho Analytics. |
| `groups.create` | `zohoanalytics.api.groups.create` | `write` | Create Group in Zoho Analytics. |
| `groups.delete` | `zohoanalytics.api.groups.delete` | `destructive` | Delete Group in Zoho Analytics. |
| `groups.getGroupDetails` | `zohoanalytics.api.groups.getGroupDetails` | `read` | Get Group Details in Zoho Analytics. |
| `groups.list` | `zohoanalytics.api.groups.list` | `read` | Get Group List in Zoho Analytics. |
| `groups.removeGroupMembers` | `zohoanalytics.api.groups.removeGroupMembers` | `destructive` | Remove Group Members. |
| `groups.update` | `zohoanalytics.api.groups.update` | `write` | Rename Group in Zoho Analytics. |
| `importJobs.batchImportExistingTable` | `zohoanalytics.api.importJobs.batchImportExistingTable` | `write` | Batch Import Data into Existing Table. |
| `importJobs.batchImportNewTable` | `zohoanalytics.api.importJobs.batchImportNewTable` | `write` | Batch Import Data into New Table. |
| `importJobs.createImportJobExistingTable` | `zohoanalytics.api.importJobs.createImportJobExistingTable` | `write` | Create Import Job for an Existing Table. |
| `importJobs.createImportJobNewTable` | `zohoanalytics.api.importJobs.createImportJobNewTable` | `write` | Create Import Job for a New Table. |
| `importJobs.getImportJobDetails` | `zohoanalytics.api.importJobs.getImportJobDetails` | `read` | Get Import Job Details. |
| `imports.importDataExistingTable` | `zohoanalytics.api.imports.importDataExistingTable` | `write` | Import Data into an Existing Table. |
| `imports.importDataNewTable` | `zohoanalytics.api.imports.importDataNewTable` | `write` | Import Data into a New Table. |
| `linkedWorkspaces.create` | `zohoanalytics.api.linkedWorkspaces.create` | `write` | Sync Linked Workspaces. |
| `linkedWorkspaces.getLinkableWorkspaces` | `zohoanalytics.api.linkedWorkspaces.getLinkableWorkspaces` | `read` | Get Linkable Workspaces. |
| `linkedWorkspaces.getLinkedWorkspacesForMasterWorkspace` | `zohoanalytics.api.linkedWorkspaces.getLinkedWorkspacesForMasterWorkspace` | `read` | Get Linked Workspaces For Master Workspace. |
| `linkedWorkspaces.getLinkedWorkspacesForOrganization` | `zohoanalytics.api.linkedWorkspaces.getLinkedWorkspacesForOrganization` | `read` | Get Linked Workspaces For Organization. |
| `linkedWorkspaces.getLinkedWorkspaceSyncDetails` | `zohoanalytics.api.linkedWorkspaces.getLinkedWorkspaceSyncDetails` | `read` | Get Linked Workspace Sync Details. |
| `linkedWorkspaces.getWorkspaceLinkingCompatibility` | `zohoanalytics.api.linkedWorkspaces.getWorkspaceLinkingCompatibility` | `read` | Get Workspace Linking Compatibility. |
| `linkedWorkspaces.linkWorkspaces` | `zohoanalytics.api.linkedWorkspaces.linkWorkspaces` | `write` | Link Workspaces in Zoho Analytics. |
| `linkedWorkspaces.unlinkWorkspaces` | `zohoanalytics.api.linkedWorkspaces.unlinkWorkspaces` | `destructive` | Unlink Workspaces in Zoho Analytics. |
| `lookups.create` | `zohoanalytics.api.lookups.create` | `write` | Add Lookup in Zoho Analytics. |
| `lookups.delete` | `zohoanalytics.api.lookups.delete` | `destructive` | Remove Lookup in Zoho Analytics. |
| `organizationResources.listDashboards` | `zohoanalytics.api.organizationResources.listDashboards` | `read` | Get Org Dashboards in Zoho Analytics. |
| `organizationResources.listRecentItems` | `zohoanalytics.api.organizationResources.listRecentItems` | `read` | Get Org Recent Items. |
| `organizationResources.listWorkspaces` | `zohoanalytics.api.organizationResources.listWorkspaces` | `read` | Get Org Workspaces in Zoho Analytics. |
| `organizations.getMetaDetails` | `zohoanalytics.api.organizations.getMetaDetails` | `read` | Get Meta Details From Name. |
| `organizations.getResourceDetails` | `zohoanalytics.api.organizations.getResourceDetails` | `read` | Get Resource Details. |
| `organizations.getSubscriptionDetails` | `zohoanalytics.api.organizations.getSubscriptionDetails` | `read` | Get Subscription Details. |
| `organizations.list` | `zohoanalytics.api.organizations.list` | `read` | List organizations the authenticated user can access. |
| `publishing.createPrivateUrl` | `zohoanalytics.api.publishing.createPrivateUrl` | `write` | Create Private URL in Zoho Analytics. |
| `publishing.getPrivateUrl` | `zohoanalytics.api.publishing.getPrivateUrl` | `read` | Get Private URL in Zoho Analytics. |
| `publishing.getPublishConfigurations` | `zohoanalytics.api.publishing.getPublishConfigurations` | `read` | Get Publish Configurations. |
| `publishing.makeViewsPublic` | `zohoanalytics.api.publishing.makeViewsPublic` | `write` | Make Views Public in Zoho Analytics. |
| `publishing.removePrivateAccess` | `zohoanalytics.api.publishing.removePrivateAccess` | `destructive` | Remove Private Access. |
| `publishing.removePublicPermission` | `zohoanalytics.api.publishing.removePublicPermission` | `destructive` | Remove Public Permission. |
| `publishing.updatePublishConfigurations` | `zohoanalytics.api.publishing.updatePublishConfigurations` | `destructive` | Update Publish Configurations. |
| `queryTables.create` | `zohoanalytics.api.queryTables.create` | `write` | Create Query Table in Zoho Analytics. |
| `queryTables.getQueryTableDetails` | `zohoanalytics.api.queryTables.getQueryTableDetails` | `read` | Get Query Table Details. |
| `queryTables.list` | `zohoanalytics.api.queryTables.list` | `read` | Get Query Tables in Zoho Analytics. |
| `queryTables.update` | `zohoanalytics.api.queryTables.update` | `write` | Edit Query Table in Zoho Analytics. |
| `reports.create` | `zohoanalytics.api.reports.create` | `write` | Create Report in Zoho Analytics. |
| `reports.getReportMetadata` | `zohoanalytics.api.reports.getReportMetadata` | `read` | Read Report Metadata. |
| `reports.update` | `zohoanalytics.api.reports.update` | `write` | Update Report in Zoho Analytics. |
| `roles.createCustom` | `zohoanalytics.api.roles.createCustom` | `write` | Create Custom Role in Zoho Analytics. |
| `roles.deleteCustom` | `zohoanalytics.api.roles.deleteCustom` | `destructive` | Delete Custom Role in Zoho Analytics. |
| `roles.getCustom` | `zohoanalytics.api.roles.getCustom` | `read` | Get Custom Roles in Zoho Analytics. |
| `roles.updateCustom` | `zohoanalytics.api.roles.updateCustom` | `write` | Update Custom Role in Zoho Analytics. |
| `rows.create` | `zohoanalytics.api.rows.create` | `write` | Add Row in Zoho Analytics. |
| `rows.deleteMany` | `zohoanalytics.api.rows.deleteMany` | `destructive` | Delete Row in Zoho Analytics. |
| `rows.updateMany` | `zohoanalytics.api.rows.updateMany` | `write` | Update Rows in Zoho Analytics. |
| `security.getOrgAccessRestrictions` | `zohoanalytics.api.security.getOrgAccessRestrictions` | `read` | Get Org Access Restrictions. |
| `security.getWorkspaceAccessRestrictions` | `zohoanalytics.api.security.getWorkspaceAccessRestrictions` | `read` | Get Workspace Access Restrictions. |
| `security.updateOrgAccessRestrictions` | `zohoanalytics.api.security.updateOrgAccessRestrictions` | `destructive` | Update Org Access Restrictions. |
| `security.updateWorkspaceAccessRestrictions` | `zohoanalytics.api.security.updateWorkspaceAccessRestrictions` | `destructive` | Update Workspace Access Restrictions. |
| `shares.delete` | `zohoanalytics.api.shares.delete` | `destructive` | Remove Share in Zoho Analytics. |
| `shares.getSharedDetailsForViews` | `zohoanalytics.api.shares.getSharedDetailsForViews` | `read` | Get Shared Details For Views. |
| `shares.getUserPermissions` | `zohoanalytics.api.shares.getUserPermissions` | `read` | Get User Permissions. |
| `shares.getWorkspaceSharedDetails` | `zohoanalytics.api.shares.getWorkspaceSharedDetails` | `read` | Get Workspace Shared Details. |
| `shares.shareViews` | `zohoanalytics.api.shares.shareViews` | `destructive` | Share Views in Zoho Analytics. |
| `shares.updateSharedDetailsForView` | `zohoanalytics.api.shares.updateSharedDetailsForView` | `destructive` | Update Shared Details For View. |
| `slideshows.create` | `zohoanalytics.api.slideshows.create` | `write` | Create Slideshow in Zoho Analytics. |
| `slideshows.delete` | `zohoanalytics.api.slideshows.delete` | `destructive` | Delete Slideshow in Zoho Analytics. |
| `slideshows.getSlideshowDetails` | `zohoanalytics.api.slideshows.getSlideshowDetails` | `read` | Get Slideshow Details. |
| `slideshows.getSlideshowUrl` | `zohoanalytics.api.slideshows.getSlideshowUrl` | `read` | Get Slideshow URL in Zoho Analytics. |
| `slideshows.list` | `zohoanalytics.api.slideshows.list` | `read` | Get Slideshows in Zoho Analytics. |
| `slideshows.update` | `zohoanalytics.api.slideshows.update` | `write` | Update Slideshow in Zoho Analytics. |
| `tables.create` | `zohoanalytics.api.tables.create` | `write` | Create Table in Zoho Analytics. |
| `tables.getTableMetadata` | `zohoanalytics.api.tables.getTableMetadata` | `read` | Get Table Metadata in Zoho Analytics. |
| `tags.addTagsToView` | `zohoanalytics.api.tags.addTagsToView` | `write` | Add Multiple Tags To View. |
| `tags.addTagToViews` | `zohoanalytics.api.tags.addTagToViews` | `write` | Add Tag To Multiple Views. |
| `tags.create` | `zohoanalytics.api.tags.create` | `write` | Create Tag in Zoho Analytics. |
| `tags.delete` | `zohoanalytics.api.tags.delete` | `destructive` | Delete Tag in Zoho Analytics. |
| `tags.getTaggedViews` | `zohoanalytics.api.tags.getTaggedViews` | `read` | Get Tagged Views in Zoho Analytics. |
| `tags.getView` | `zohoanalytics.api.tags.getView` | `read` | Get View Tags in Zoho Analytics. |
| `tags.list` | `zohoanalytics.api.tags.list` | `read` | Get Tags List in Zoho Analytics. |
| `tags.removeTagFromViews` | `zohoanalytics.api.tags.removeTagFromViews` | `destructive` | Remove Tag From Multiple Views. |
| `tags.removeTagsFromView` | `zohoanalytics.api.tags.removeTagsFromView` | `destructive` | Remove Multiple Tags From View. |
| `tags.update` | `zohoanalytics.api.tags.update` | `write` | Update Tag in Zoho Analytics. |
| `trash.deleteTrashView` | `zohoanalytics.api.trash.deleteTrashView` | `destructive` | Delete Trash View in Zoho Analytics. |
| `trash.getTrashViews` | `zohoanalytics.api.trash.getTrashViews` | `read` | Get Trash Views in Zoho Analytics. |
| `trash.restoreTrashView` | `zohoanalytics.api.trash.restoreTrashView` | `write` | Restore Trash View in Zoho Analytics. |
| `users.changeUserRole` | `zohoanalytics.api.users.changeUserRole` | `write` | Change User Role in Zoho Analytics. |
| `users.create` | `zohoanalytics.api.users.create` | `destructive` | Add Users in Zoho Analytics. |
| `users.deActivate` | `zohoanalytics.api.users.deActivate` | `write` | Deactivate Users in Zoho Analytics. |
| `users.delete` | `zohoanalytics.api.users.delete` | `destructive` | Remove Users in Zoho Analytics. |
| `users.getOrgAdmins` | `zohoanalytics.api.users.getOrgAdmins` | `read` | Get Org Admins in Zoho Analytics. |
| `users.list` | `zohoanalytics.api.users.list` | `read` | Get Users in Zoho Analytics. |
| `users.update` | `zohoanalytics.api.users.update` | `write` | Activate Users in Zoho Analytics. |
| `variables.create` | `zohoanalytics.api.variables.create` | `write` | Create Variable in Zoho Analytics. |
| `variables.delete` | `zohoanalytics.api.variables.delete` | `destructive` | Delete Variable in Zoho Analytics. |
| `variables.getVariableDetails` | `zohoanalytics.api.variables.getVariableDetails` | `read` | Get Variable Details. |
| `variables.list` | `zohoanalytics.api.variables.list` | `read` | Get Variables in Zoho Analytics. |
| `variables.update` | `zohoanalytics.api.variables.update` | `write` | Edit Variable in Zoho Analytics. |
| `viewPreferences.addFavoriteView` | `zohoanalytics.api.viewPreferences.addFavoriteView` | `write` | Add Favorite View in Zoho Analytics. |
| `viewPreferences.removeFavoriteView` | `zohoanalytics.api.viewPreferences.removeFavoriteView` | `destructive` | Remove Favorite View. |
| `views.create` | `zohoanalytics.api.views.create` | `write` | Copy Views in Zoho Analytics. |
| `views.createSimilar` | `zohoanalytics.api.views.createSimilar` | `write` | Create Similar Views. |
| `views.delete` | `zohoanalytics.api.views.delete` | `destructive` | Delete View in Zoho Analytics. |
| `views.getViewDependents` | `zohoanalytics.api.views.getViewDependents` | `read` | Get View Dependents. |
| `views.getViewDetails` | `zohoanalytics.api.views.getViewDetails` | `read` | Get View Details in Zoho Analytics. |
| `views.getViewUrl` | `zohoanalytics.api.views.getViewUrl` | `read` | Get View URL in Zoho Analytics. |
| `views.list` | `zohoanalytics.api.views.list` | `read` | Get View List in Zoho Analytics. |
| `views.saveAs` | `zohoanalytics.api.views.saveAs` | `write` | Save As View in Zoho Analytics. |
| `views.update` | `zohoanalytics.api.views.update` | `write` | Rename View in Zoho Analytics. |
| `workspacePreferences.addDefaultWorkspace` | `zohoanalytics.api.workspacePreferences.addDefaultWorkspace` | `write` | Add Default Workspace. |
| `workspacePreferences.addFavoriteWorkspace` | `zohoanalytics.api.workspacePreferences.addFavoriteWorkspace` | `write` | Add Favourite Workspace. |
| `workspacePreferences.removeDefaultWorkspace` | `zohoanalytics.api.workspacePreferences.removeDefaultWorkspace` | `destructive` | Remove Default Workspace. |
| `workspacePreferences.removeFavoriteWorkspace` | `zohoanalytics.api.workspacePreferences.removeFavoriteWorkspace` | `destructive` | Remove Favourite Workspace. |
| `workspaces.copyWorkspace` | `zohoanalytics.api.workspaces.copyWorkspace` | `write` | Copy Workspace in Zoho Analytics. |
| `workspaces.create` | `zohoanalytics.api.workspaces.create` | `write` | Create Workspace in Zoho Analytics. |
| `workspaces.delete` | `zohoanalytics.api.workspaces.delete` | `destructive` | Delete Workspace in Zoho Analytics. |
| `workspaces.exportAsTemplate` | `zohoanalytics.api.workspaces.exportAsTemplate` | `read` | Export as Template in Zoho Analytics. |
| `workspaces.get` | `zohoanalytics.api.workspaces.get` | `read` | Get Workspace Info in Zoho Analytics. |
| `workspaces.getWorkspaceSecretKey` | `zohoanalytics.api.workspaces.getWorkspaceSecretKey` | `read` | Get Workspace Secret Key. |
| `workspaces.update` | `zohoanalytics.api.workspaces.update` | `write` | Rename Workspace in Zoho Analytics. |
| `workspaceUsers.addWorkspaceAdmins` | `zohoanalytics.api.workspaceUsers.addWorkspaceAdmins` | `write` | Add Workspace Admins. |
| `workspaceUsers.changeWorkspaceUsersRole` | `zohoanalytics.api.workspaceUsers.changeWorkspaceUsersRole` | `write` | Change Workspace Users Role. |
| `workspaceUsers.changeWorkspaceUsersStatus` | `zohoanalytics.api.workspaceUsers.changeWorkspaceUsersStatus` | `write` | Change Workspace Users Status. |
| `workspaceUsers.create` | `zohoanalytics.api.workspaceUsers.create` | `write` | Add Workspace Users. |
| `workspaceUsers.delete` | `zohoanalytics.api.workspaceUsers.delete` | `destructive` | Remove Workspace Users. |
| `workspaceUsers.getWorkspaceAdmins` | `zohoanalytics.api.workspaceUsers.getWorkspaceAdmins` | `read` | Get Workspace Admins. |
| `workspaceUsers.list` | `zohoanalytics.api.workspaceUsers.list` | `read` | Get Workspace Users. |
| `workspaceUsers.removeWorkspaceAdmins` | `zohoanalytics.api.workspaceUsers.removeWorkspaceAdmins` | `destructive` | Remove Workspace Admins. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohoanalytics

## License

Apache-2.0
