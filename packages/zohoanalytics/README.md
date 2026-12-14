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
| `alerts.getConfiguration` | `zohoanalytics.api.alerts.getConfiguration` | `read` | Get Alert Configuration. |
| `alerts.getEvents` | `zohoanalytics.api.alerts.getEvents` | `read` | Get Alert Events in Zoho Analytics. |
| `alerts.getViewMetadataFor` | `zohoanalytics.api.alerts.getViewMetadataFor` | `read` | Get View Metadata For Alert. |
| `alerts.listByView` | `zohoanalytics.api.alerts.listByView` | `read` | Get Alerts In View in Zoho Analytics. |
| `alerts.listByWorkspace` | `zohoanalytics.api.alerts.listByWorkspace` | `read` | Get Alerts In Workspace. |
| `alerts.run` | `zohoanalytics.api.alerts.run` | `destructive` | Run Alert in Zoho Analytics. |
| `alerts.update` | `zohoanalytics.api.alerts.update` | `destructive` | Update Alert in Zoho Analytics. |
| `autoAnalysis.autoAnalyseColumn` | `zohoanalytics.api.autoAnalysis.autoAnalyseColumn` | `write` | Auto Analyse Column. |
| `autoAnalysis.autoAnalyseView` | `zohoanalytics.api.autoAnalysis.autoAnalyseView` | `write` | Auto Analyse View in Zoho Analytics. |
| `autoMl.autoMLWhatIfAnalysis` | `zohoanalytics.api.autoMl.autoMLWhatIfAnalysis` | `write` | AutoML What If Analysis. |
| `autoMl.createAnalysis` | `zohoanalytics.api.autoMl.createAnalysis` | `destructive` | Create AutoML Analysis. |
| `autoMl.createAnalysisDeployment` | `zohoanalytics.api.autoMl.createAnalysisDeployment` | `destructive` | Create AutoML Analysis Deployment. |
| `autoMl.deleteAutoMLAnalysis` | `zohoanalytics.api.autoMl.deleteAutoMLAnalysis` | `destructive` | Delete AutoML Analysis. |
| `autoMl.deleteAutoMLAnalysisModel` | `zohoanalytics.api.autoMl.deleteAutoMLAnalysisModel` | `destructive` | Delete AutoML Analysis Model. |
| `autoMl.deleteAutoMLAnalysisModelDeployment` | `zohoanalytics.api.autoMl.deleteAutoMLAnalysisModelDeployment` | `destructive` | Delete AutoML Analysis Model Deployment. |
| `autoMl.getAnalysisDetails` | `zohoanalytics.api.autoMl.getAnalysisDetails` | `read` | Get AutoML Analysis Details. |
| `autoMl.getAnalysisInOrg` | `zohoanalytics.api.autoMl.getAnalysisInOrg` | `read` | Get AutoML Analysis In Org. |
| `autoMl.getAnalysisInWorkspace` | `zohoanalytics.api.autoMl.getAnalysisInWorkspace` | `read` | Get AutoML Analysis In Workspace. |
| `autoMl.getDeploymentsForModel` | `zohoanalytics.api.autoMl.getDeploymentsForModel` | `read` | Get Deployments For A Model. |
| `autoMl.runAnalysis` | `zohoanalytics.api.autoMl.runAnalysis` | `write` | Run AutoML Analysis. |
| `backups.backupWorkspaceNow` | `zohoanalytics.api.backups.backupWorkspaceNow` | `destructive` | Backup Workspace Now. |
| `backups.downloadWorkspace` | `zohoanalytics.api.backups.downloadWorkspace` | `read` | Download Workspace Backup. |
| `backups.getWorkspace` | `zohoanalytics.api.backups.getWorkspace` | `read` | Get Workspace Backups. |
| `backups.getWorkspaceBackupStatus` | `zohoanalytics.api.backups.getWorkspaceBackupStatus` | `read` | Get Workspace Backup Status. |
| `backups.getWorkspaceRestoreStatus` | `zohoanalytics.api.backups.getWorkspaceRestoreStatus` | `read` | Get Workspace Restore Status. |
| `backups.restoreWorkspaceFrom` | `zohoanalytics.api.backups.restoreWorkspaceFrom` | `destructive` | Restore Workspace from Backup. |
| `columns.create` | `zohoanalytics.api.columns.create` | `write` | Add Column in Zoho Analytics. |
| `columns.delete` | `zohoanalytics.api.columns.delete` | `destructive` | Delete Column in Zoho Analytics. |
| `columns.getDependents` | `zohoanalytics.api.columns.getDependents` | `read` | Get Column Dependents. |
| `columns.hide` | `zohoanalytics.api.columns.hide` | `write` | Hide Columns in Zoho Analytics. |
| `columns.reorder` | `zohoanalytics.api.columns.reorder` | `write` | Reorder Columns in Zoho Analytics. |
| `columns.show` | `zohoanalytics.api.columns.show` | `write` | Show Columns in Zoho Analytics. |
| `columns.sortDataBy` | `zohoanalytics.api.columns.sortDataBy` | `write` | Sort Data by Columns. |
| `columns.update` | `zohoanalytics.api.columns.update` | `write` | Rename Column in Zoho Analytics. |
| `connections.getDatasources` | `zohoanalytics.api.connections.getDatasources` | `read` | Get Datasources in Zoho Analytics. |
| `connections.getLastImportDetails` | `zohoanalytics.api.connections.getLastImportDetails` | `read` | Get Last Import Details. |
| `connections.refetchDatasource` | `zohoanalytics.api.connections.refetchDatasource` | `write` | Refetch Data in Zoho Analytics. |
| `connections.syncDatasource` | `zohoanalytics.api.connections.syncDatasource` | `write` | Sync Data in Zoho Analytics. |
| `connections.updateDatasource` | `zohoanalytics.api.connections.updateDatasource` | `write` | Update Datasource Connection. |
| `dashboards.create` | `zohoanalytics.api.dashboards.create` | `write` | Create Dashboard in Zoho Analytics. |
| `dashboards.getMetadata` | `zohoanalytics.api.dashboards.getMetadata` | `read` | Read Dashboard Metadata. |
| `dashboards.update` | `zohoanalytics.api.dashboards.update` | `write` | Update Dashboard in Zoho Analytics. |
| `domains.disableDomainWorkspace` | `zohoanalytics.api.domains.disableDomainWorkspace` | `destructive` | Disable Workspace for Domain Access. |
| `domains.enableDomainWorkspace` | `zohoanalytics.api.domains.enableDomainWorkspace` | `write` | Enable Workspace for Domain Access. |
| `emailSchedules.changeEmailScheduleStatus` | `zohoanalytics.api.emailSchedules.changeEmailScheduleStatus` | `destructive` | Change Email Schedule Status. |
| `emailSchedules.create` | `zohoanalytics.api.emailSchedules.create` | `destructive` | Create Email Schedule. |
| `emailSchedules.delete` | `zohoanalytics.api.emailSchedules.delete` | `destructive` | Delete Email Schedule. |
| `emailSchedules.list` | `zohoanalytics.api.emailSchedules.list` | `read` | Get Email Schedules. |
| `emailSchedules.triggerEmailSchedule` | `zohoanalytics.api.emailSchedules.triggerEmailSchedule` | `destructive` | Trigger Email Schedule. |
| `emailSchedules.update` | `zohoanalytics.api.emailSchedules.update` | `destructive` | Update Email Schedule. |
| `embeds.getUrl` | `zohoanalytics.api.embeds.getUrl` | `read` | Get Embed URL in Zoho Analytics. |
| `exportJobs.createSQLQuery` | `zohoanalytics.api.exportJobs.createSQLQuery` | `read` | Create Export Job using SQL Query. |
| `exportJobs.createViewId` | `zohoanalytics.api.exportJobs.createViewId` | `read` | Create Export Job using View ID. |
| `exportJobs.downloadExportedData` | `zohoanalytics.api.exportJobs.downloadExportedData` | `read` | Download Exported Data. |
| `exportJobs.getDetails` | `zohoanalytics.api.exportJobs.getDetails` | `read` | Get Export Job Details. |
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
| `groups.addMembers` | `zohoanalytics.api.groups.addMembers` | `write` | Add Group Members in Zoho Analytics. |
| `groups.create` | `zohoanalytics.api.groups.create` | `write` | Create Group in Zoho Analytics. |
| `groups.delete` | `zohoanalytics.api.groups.delete` | `destructive` | Delete Group in Zoho Analytics. |
| `groups.getDetails` | `zohoanalytics.api.groups.getDetails` | `read` | Get Group Details in Zoho Analytics. |
| `groups.list` | `zohoanalytics.api.groups.list` | `read` | Get Group List in Zoho Analytics. |
| `groups.removeMembers` | `zohoanalytics.api.groups.removeMembers` | `destructive` | Remove Group Members. |
| `groups.update` | `zohoanalytics.api.groups.update` | `write` | Rename Group in Zoho Analytics. |
| `importJobs.batchImportExistingTable` | `zohoanalytics.api.importJobs.batchImportExistingTable` | `write` | Batch Import Data into Existing Table. |
| `importJobs.batchImportNewTable` | `zohoanalytics.api.importJobs.batchImportNewTable` | `write` | Batch Import Data into New Table. |
| `importJobs.createExistingTable` | `zohoanalytics.api.importJobs.createExistingTable` | `write` | Create Import Job for an Existing Table. |
| `importJobs.createNewTable` | `zohoanalytics.api.importJobs.createNewTable` | `write` | Create Import Job for a New Table. |
| `importJobs.getDetails` | `zohoanalytics.api.importJobs.getDetails` | `read` | Get Import Job Details. |
| `imports.importDataExistingTable` | `zohoanalytics.api.imports.importDataExistingTable` | `write` | Import Data into an Existing Table. |
| `imports.importDataNewTable` | `zohoanalytics.api.imports.importDataNewTable` | `write` | Import Data into a New Table. |
| `linkedWorkspaces.create` | `zohoanalytics.api.linkedWorkspaces.create` | `write` | Sync Linked Workspaces. |
| `linkedWorkspaces.getForMasterWorkspace` | `zohoanalytics.api.linkedWorkspaces.getForMasterWorkspace` | `read` | Get Linked Workspaces For Master Workspace. |
| `linkedWorkspaces.getForOrganization` | `zohoanalytics.api.linkedWorkspaces.getForOrganization` | `read` | Get Linked Workspaces For Organization. |
| `linkedWorkspaces.getLinkableWorkspaces` | `zohoanalytics.api.linkedWorkspaces.getLinkableWorkspaces` | `read` | Get Linkable Workspaces. |
| `linkedWorkspaces.getSyncDetails` | `zohoanalytics.api.linkedWorkspaces.getSyncDetails` | `read` | Get Linked Workspace Sync Details. |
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
| `queryTables.getDetails` | `zohoanalytics.api.queryTables.getDetails` | `read` | Get Query Table Details. |
| `queryTables.list` | `zohoanalytics.api.queryTables.list` | `read` | Get Query Tables in Zoho Analytics. |
| `queryTables.update` | `zohoanalytics.api.queryTables.update` | `write` | Edit Query Table in Zoho Analytics. |
| `reports.create` | `zohoanalytics.api.reports.create` | `write` | Create Report in Zoho Analytics. |
| `reports.getMetadata` | `zohoanalytics.api.reports.getMetadata` | `read` | Read Report Metadata. |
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
| `slideshows.getDetails` | `zohoanalytics.api.slideshows.getDetails` | `read` | Get Slideshow Details. |
| `slideshows.getUrl` | `zohoanalytics.api.slideshows.getUrl` | `read` | Get Slideshow URL in Zoho Analytics. |
| `slideshows.list` | `zohoanalytics.api.slideshows.list` | `read` | Get Slideshows in Zoho Analytics. |
| `slideshows.update` | `zohoanalytics.api.slideshows.update` | `write` | Update Slideshow in Zoho Analytics. |
| `tables.create` | `zohoanalytics.api.tables.create` | `write` | Create Table in Zoho Analytics. |
| `tables.getMetadata` | `zohoanalytics.api.tables.getMetadata` | `read` | Get Table Metadata in Zoho Analytics. |
| `tags.addToView` | `zohoanalytics.api.tags.addToView` | `write` | Add Multiple Tags To View. |
| `tags.addToViews` | `zohoanalytics.api.tags.addToViews` | `write` | Add Tag To Multiple Views. |
| `tags.create` | `zohoanalytics.api.tags.create` | `write` | Create Tag in Zoho Analytics. |
| `tags.delete` | `zohoanalytics.api.tags.delete` | `destructive` | Delete Tag in Zoho Analytics. |
| `tags.getTaggedViews` | `zohoanalytics.api.tags.getTaggedViews` | `read` | Get Tagged Views in Zoho Analytics. |
| `tags.getView` | `zohoanalytics.api.tags.getView` | `read` | Get View Tags in Zoho Analytics. |
| `tags.list` | `zohoanalytics.api.tags.list` | `read` | Get Tags List in Zoho Analytics. |
| `tags.removeFromView` | `zohoanalytics.api.tags.removeFromView` | `destructive` | Remove Multiple Tags From View. |
| `tags.removeFromViews` | `zohoanalytics.api.tags.removeFromViews` | `destructive` | Remove Tag From Multiple Views. |
| `tags.update` | `zohoanalytics.api.tags.update` | `write` | Update Tag in Zoho Analytics. |
| `trash.deleteTrashView` | `zohoanalytics.api.trash.deleteTrashView` | `destructive` | Delete Trash View in Zoho Analytics. |
| `trash.getViews` | `zohoanalytics.api.trash.getViews` | `read` | Get Trash Views in Zoho Analytics. |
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
| `variables.getDetails` | `zohoanalytics.api.variables.getDetails` | `read` | Get Variable Details. |
| `variables.list` | `zohoanalytics.api.variables.list` | `read` | Get Variables in Zoho Analytics. |
| `variables.update` | `zohoanalytics.api.variables.update` | `write` | Edit Variable in Zoho Analytics. |
| `viewPreferences.addFavoriteView` | `zohoanalytics.api.viewPreferences.addFavoriteView` | `write` | Add Favorite View in Zoho Analytics. |
| `viewPreferences.removeFavoriteView` | `zohoanalytics.api.viewPreferences.removeFavoriteView` | `destructive` | Remove Favorite View. |
| `views.create` | `zohoanalytics.api.views.create` | `write` | Copy Views in Zoho Analytics. |
| `views.createSimilar` | `zohoanalytics.api.views.createSimilar` | `write` | Create Similar Views. |
| `views.delete` | `zohoanalytics.api.views.delete` | `destructive` | Delete View in Zoho Analytics. |
| `views.getDependents` | `zohoanalytics.api.views.getDependents` | `read` | Get View Dependents. |
| `views.getDetails` | `zohoanalytics.api.views.getDetails` | `read` | Get View Details in Zoho Analytics. |
| `views.getUrl` | `zohoanalytics.api.views.getUrl` | `read` | Get View URL in Zoho Analytics. |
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
| `workspaces.revealSecretKey` | `zohoanalytics.api.workspaces.revealSecretKey` | `destructive` | Get Workspace Secret Key. |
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
