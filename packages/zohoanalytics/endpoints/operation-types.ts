// Generated from ZohoAnalytics's OpenAPI spec (https://github.com/zoho/analytics-oas/tree/211c5bc1ca938b3920d9dd7eb6c3d189c4ea18fb/v2.0,
// fetched 2026-12-08); zohoanalytics-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoAnalyticsJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoAnalyticsJsonValue[]
	| { [key: string]: ZohoAnalyticsJsonValue | undefined };

export const ZOHOANALYTICS_OPERATION_IDS = [
	'alerts.changeAlertStatus',
	'alerts.create',
	'alerts.delete',
	'alerts.getAlertConfiguration',
	'alerts.getAlertEvents',
	'alerts.getAlertsInView',
	'alerts.getAlertsInWorkspace',
	'alerts.getViewMetadataFor',
	'alerts.runAlert',
	'alerts.update',
	'autoAnalysis.autoAnalyseColumn',
	'autoAnalysis.autoAnalyseView',
	'autoMl.autoMLWhatIfAnalysis',
	'autoMl.createAutoMLAnalysis',
	'autoMl.createAutoMLAnalysisDeployment',
	'autoMl.deleteAutoMLAnalysis',
	'autoMl.deleteAutoMLAnalysisModel',
	'autoMl.deleteAutoMLAnalysisModelDeployment',
	'autoMl.getAutoMLAnalysisDetails',
	'autoMl.getAutoMLAnalysisInOrg',
	'autoMl.getAutoMLAnalysisInWorkspace',
	'autoMl.getDeploymentsForModel',
	'autoMl.runAutoMLAnalysis',
	'backups.backupWorkspaceNow',
	'backups.downloadWorkspace',
	'backups.getWorkspace',
	'backups.getWorkspaceBackupStatus',
	'backups.getWorkspaceRestoreStatus',
	'backups.restoreWorkspaceFrom',
	'columns.create',
	'columns.delete',
	'columns.getColumnDependents',
	'columns.hideColumns',
	'columns.reorderColumns',
	'columns.showColumns',
	'columns.sortDataBy',
	'columns.update',
	'connections.getDatasources',
	'connections.getLastImportDetails',
	'connections.refetchDatasource',
	'connections.syncDatasource',
	'connections.updateDatasource',
	'dashboards.create',
	'dashboards.getDashboardMetadata',
	'dashboards.update',
	'domains.disableDomainWorkspace',
	'domains.enableDomainWorkspace',
	'emailSchedules.changeEmailScheduleStatus',
	'emailSchedules.create',
	'emailSchedules.delete',
	'emailSchedules.list',
	'emailSchedules.triggerEmailSchedule',
	'emailSchedules.update',
	'embeds.getEmbedUrl',
	'exportJobs.createExportJobSQLQuery',
	'exportJobs.createExportJobViewId',
	'exportJobs.downloadExportedData',
	'exportJobs.getExportJobDetails',
	'exports.exportDataView',
	'folders.changeFolderHierarchy',
	'folders.changeFolderPosition',
	'folders.create',
	'folders.delete',
	'folders.list',
	'folders.makeDefault',
	'folders.moveViewsTo',
	'folders.update',
	'formulaColumns.copyFormulas',
	'formulaColumns.create',
	'formulaColumns.delete',
	'formulaColumns.getCustomFormulaList',
	'formulaColumns.update',
	'formulas.addAggregate',
	'formulas.deleteAggregate',
	'formulas.editAggregate',
	'formulas.getAggregateFormulaDependents',
	'formulas.getAggregateFormulaList',
	'formulas.getAggregateFormulaValue',
	'formulas.getAggregateFormulasInWorkspace',
	'groups.addGroupMembers',
	'groups.create',
	'groups.delete',
	'groups.getGroupDetails',
	'groups.list',
	'groups.removeGroupMembers',
	'groups.update',
	'importJobs.batchImportExistingTable',
	'importJobs.batchImportNewTable',
	'importJobs.createImportJobExistingTable',
	'importJobs.createImportJobNewTable',
	'importJobs.getImportJobDetails',
	'imports.importDataExistingTable',
	'imports.importDataNewTable',
	'linkedWorkspaces.create',
	'linkedWorkspaces.getLinkableWorkspaces',
	'linkedWorkspaces.getLinkedWorkspaceSyncDetails',
	'linkedWorkspaces.getLinkedWorkspacesForMasterWorkspace',
	'linkedWorkspaces.getLinkedWorkspacesForOrganization',
	'linkedWorkspaces.getWorkspaceLinkingCompatibility',
	'linkedWorkspaces.linkWorkspaces',
	'linkedWorkspaces.unlinkWorkspaces',
	'lookups.create',
	'lookups.delete',
	'organizationResources.listDashboards',
	'organizationResources.listRecentItems',
	'organizationResources.listWorkspaces',
	'organizations.getMetaDetails',
	'organizations.getResourceDetails',
	'organizations.getSubscriptionDetails',
	'organizations.list',
	'publishing.createPrivateUrl',
	'publishing.getPrivateUrl',
	'publishing.getPublishConfigurations',
	'publishing.makeViewsPublic',
	'publishing.removePrivateAccess',
	'publishing.removePublicPermission',
	'publishing.updatePublishConfigurations',
	'queryTables.create',
	'queryTables.getQueryTableDetails',
	'queryTables.list',
	'queryTables.update',
	'reports.create',
	'reports.getReportMetadata',
	'reports.update',
	'roles.createCustom',
	'roles.deleteCustom',
	'roles.getCustom',
	'roles.updateCustom',
	'rows.create',
	'rows.deleteMany',
	'rows.updateMany',
	'security.getOrgAccessRestrictions',
	'security.getWorkspaceAccessRestrictions',
	'security.updateOrgAccessRestrictions',
	'security.updateWorkspaceAccessRestrictions',
	'shares.delete',
	'shares.getSharedDetailsForViews',
	'shares.getUserPermissions',
	'shares.getWorkspaceSharedDetails',
	'shares.shareViews',
	'shares.updateSharedDetailsForView',
	'slideshows.create',
	'slideshows.delete',
	'slideshows.getSlideshowDetails',
	'slideshows.getSlideshowUrl',
	'slideshows.list',
	'slideshows.update',
	'tables.create',
	'tables.getTableMetadata',
	'tags.addTagToViews',
	'tags.addTagsToView',
	'tags.create',
	'tags.delete',
	'tags.getTaggedViews',
	'tags.getView',
	'tags.list',
	'tags.removeTagFromViews',
	'tags.removeTagsFromView',
	'tags.update',
	'trash.deleteTrashView',
	'trash.getTrashViews',
	'trash.restoreTrashView',
	'users.changeUserRole',
	'users.create',
	'users.deActivate',
	'users.delete',
	'users.getOrgAdmins',
	'users.list',
	'users.update',
	'variables.create',
	'variables.delete',
	'variables.getVariableDetails',
	'variables.list',
	'variables.update',
	'viewPreferences.addFavoriteView',
	'viewPreferences.removeFavoriteView',
	'views.create',
	'views.createSimilar',
	'views.delete',
	'views.getViewDependents',
	'views.getViewDetails',
	'views.getViewUrl',
	'views.list',
	'views.saveAs',
	'views.update',
	'workspacePreferences.addDefaultWorkspace',
	'workspacePreferences.addFavoriteWorkspace',
	'workspacePreferences.removeDefaultWorkspace',
	'workspacePreferences.removeFavoriteWorkspace',
	'workspaceUsers.addWorkspaceAdmins',
	'workspaceUsers.changeWorkspaceUsersRole',
	'workspaceUsers.changeWorkspaceUsersStatus',
	'workspaceUsers.create',
	'workspaceUsers.delete',
	'workspaceUsers.getWorkspaceAdmins',
	'workspaceUsers.list',
	'workspaceUsers.removeWorkspaceAdmins',
	'workspaces.copyWorkspace',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.exportAsTemplate',
	'workspaces.get',
	'workspaces.getWorkspaceSecretKey',
	'workspaces.update',
] as const;

export type ZohoAnalyticsOperationId =
	(typeof ZOHOANALYTICS_OPERATION_IDS)[number];

/** Configuration that defines the aggregate formula to be created. */
export type ZohoAnalyticsDataModelingSchemaAddAggregateFormulaConfigInput = {
	/** Display name for the new aggregate formula. Must be unique within the workspace. */
	formulaName: string;
	/** Aggregate expression built from an aggregate function such as `sum()`, `max()`, `min()`, `mean()`, `count()`, `count_distinct()` or `count_if()`, applied to columns referenced as `"TableName"."ColumnName"`. */
	expression: string;
	/** Description of the aggregate formula. */
	description?: string;
	synonyms?: ZohoAnalyticsDataModelingSchemaFormulaSynonymsInput;
	/** Ranking priority of this formula when several metrics could match a natural-language query. */
	columnPriority?: 0 | 1 | 2;
};

/** Configuration that defines the column or columns to be added. The mode is chosen from the payload: when a `columns` key is present the request is treated as a bulk add, otherwise a single column is added. */
export type ZohoAnalyticsDataModelingSchemaAddColumnConfigInput =
	| {
			/** Display name for the new column. Must be unique within the table. */
			columnName: string;
			/** Data type of the new column. */
			dataType:
				| 'PLAIN'
				| 'MULTI_LINE'
				| 'NUMBER'
				| 'POSITIVE_NUMBER'
				| 'DECIMAL_NUMBER'
				| 'CURRENCY'
				| 'PERCENT'
				| 'AUTO_NUMBER'
				| 'BOOLEAN'
				| 'DATE'
				| 'DATE_AS_DATE'
				| 'TIME'
				| 'DURATION'
				| 'EMAIL'
				| 'URL'
				| 'GEO'
				| 'GEO_NUM';
			/** Geographic role ID that specifies the geographic categorization level, such as country, state or city. Mandatory when `dataType` is `GEO` or `GEO_NUM`. */
			geoRole?: number;
			/** Controls whether the column is marked as holding Personally Identifiable Information (PII). */
			isPIIColumn?: true | false;
	  }
	| {
			columns: ZohoAnalyticsDataModelingSchemaAddColumnDefinitionsInput;
	  };

/** JSONObject that defines a single column to be added in bulk mode. */
export type ZohoAnalyticsDataModelingSchemaAddColumnDefinitionInput = {
	/** Display name for the column. Must be unique within the table. */
	columnName: string;
	/** Data type of the column. */
	dataType:
		| 'PLAIN'
		| 'MULTI_LINE'
		| 'NUMBER'
		| 'POSITIVE_NUMBER'
		| 'DECIMAL_NUMBER'
		| 'CURRENCY'
		| 'PERCENT'
		| 'AUTO_NUMBER'
		| 'BOOLEAN'
		| 'DATE'
		| 'DATE_AS_DATE'
		| 'TIME'
		| 'DURATION'
		| 'EMAIL'
		| 'URL'
		| 'GEO'
		| 'GEO_NUM';
	/** Geographic role ID that specifies the geographic categorization level. Mandatory when `dataType` is `GEO` or `GEO_NUM`. */
	geoRole?: number;
	/** Controls whether the column is marked as holding Personally Identifiable Information (PII). */
	isPIIColumn?: true | false;
	/** Controls whether a value is mandatory for this column during data entry. The `default` key becomes mandatory when this is set to true. */
	isMandatory?: true | false;
	/** Default value applied to the column when no data is provided. Mandatory when `isMandatory` is set to true. */
	default?: string;
};

/** JSONArray of column definitions to be added to the table in a single request. */
export type ZohoAnalyticsDataModelingSchemaAddColumnDefinitionsInput =
	Array<ZohoAnalyticsDataModelingSchemaAddColumnDefinitionInput>;

/** Configuration that defines the custom formula column to be created. */
export type ZohoAnalyticsDataModelingSchemaAddFormulaColumnConfigInput = {
	/** Display name for the new formula column. Must be unique within the view. */
	formulaName: string;
	/** Formula expression written in Zoho Analytics formula syntax. Column references must use the exact display name of the column, enclosed in double quotes, such as `"Unit Price" * "Quantity"`. */
	expression: string;
	/** Description of the formula column. */
	description?: string;
};

/** Configuration that identifies the reference side of the lookup relationship. The child table and the child column are identified in the request URL. */
export type ZohoAnalyticsDataModelingSchemaAddLookupConfigInput = {
	/** ID of the reference table, which is the parent table that holds the unique key values. The view must be a table in the same workspace as the child table, and it cannot be the child table itself. */
	referenceViewId: number;
	/** ID of the reference column in the reference table. The column must hold unique values and its data type must be compatible with the data type of the child column. */
	referenceColumnId: number;
};

/** JSONObject that defines a single column of the table. */
export type ZohoAnalyticsDataModelingSchemaColumnDesignInput = {
	/** Display name of the column. Must be unique within the table. */
	COLUMNNAME: string;
	/** Data type of the column. */
	DATATYPE:
		| 'PLAIN'
		| 'MULTI_LINE'
		| 'NUMBER'
		| 'POSITIVE_NUMBER'
		| 'DECIMAL_NUMBER'
		| 'CURRENCY'
		| 'PERCENT'
		| 'AUTO_NUMBER'
		| 'BOOLEAN'
		| 'DATE'
		| 'DATE_AS_DATE'
		| 'TIME'
		| 'DURATION'
		| 'EMAIL'
		| 'URL'
		| 'GEO'
		| 'GEO_NUM';
	/** Description for the column. */
	DESCRIPTION?: string;
	/** Controls whether a value is mandatory for this column during data entry. Send `true` to mark the column as mandatory. */
	MANDATORY?: string;
	/** Default value applied to the column when no data is provided. Not supported for `AUTO_NUMBER` columns. */
	DEFAULT?: string;
	/** Controls whether the column is hidden from view by default. */
	ISHIDE?: true | false;
	/** Geographic entity that the column represents, such as country, state or city. Mandatory when `DATATYPE` is `GEO` or `GEO_NUM`. */
	GEOROLE?: string;
	LOOKUPCOLUMN?: ZohoAnalyticsDataModelingSchemaLookupColumnDesignInput;
	/** Controls whether the column is marked as holding Personally Identifiable Information (PII). */
	PII?: true | false;
};

/** JSONArray of column IDs whose visibility has to be changed. All the IDs must belong to the specified view. */
export type ZohoAnalyticsDataModelingSchemaColumnIdsInput = Array<string>;

/** Configuration that identifies the formula columns to be copied and the destination workspace. */
export type ZohoAnalyticsDataModelingSchemaCopyFormulasConfigInput = {
	formulaColumnNames: ZohoAnalyticsDataModelingSchemaFormulaColumnNamesInput;
	/** ID of the destination workspace into which the formulas are copied. It must hold a view whose structure and columns match the source view. */
	destWorkspaceId: number;
	/** Secret key of the destination workspace. Mandatory when the destination workspace belongs to an organisation other than the source, and not needed for a copy within the same organisation. */
	workspaceKey?: string;
};

/** Configuration that defines the query table to be created. */
export type ZohoAnalyticsDataModelingSchemaCreateQueryTableConfigInput = {
	/** Display name for the new query table. Must be unique within the workspace. */
	queryTableName: string;
	/** SQL SELECT statement that defines the data of the query table. Every table or view named in the FROM and JOIN clauses must already exist in the same workspace, referenced by its display name. */
	sqlQuery: string;
	/** Description of the query table. */
	description?: string;
	/** ID of the folder in which the query table has to be placed. The default folder of the workspace is used when this is omitted. */
	folderId?: number;
};

/** Configuration that defines the table to be created. */
export type ZohoAnalyticsDataModelingSchemaCreateTableConfigInput = {
	tableDesign: ZohoAnalyticsDataModelingSchemaTableDesignInput;
};

/** JSONObject that holds the workspace-wide fallback definition, applied to any user who is not covered by a `userSpecificData` entry. It is mandatory for a List or a Range variable and is ignored for an All Values variable. The fields that apply depend on `variableType`: `values` and… */
export type ZohoAnalyticsDataModelingSchemaDefaultVariableDataInput = {
	values?: ZohoAnalyticsDataModelingSchemaVariableValuesInput;
	/** Lower bound of the range, for a Range variable. Sent as a string even for numeric data types, so that precision is preserved. */
	minValue?: string;
	/** Upper bound of the range, for a Range variable. Must be greater than `minValue`. */
	maxValue?: string;
	/** Increment between the selectable values of a Range variable. It must be non-zero, must not exceed the span of the range, and must divide that span evenly. */
	stepSize?: string;
	/** Value used when the variable is resolved without further input. For a List variable it must be one of the entries of `values`, and for a Range variable it must fall between `minValue` and `maxValue`. */
	defaultValue?: string;
};

/** Configuration that controls how the objects depending on the aggregate formula are handled during the deletion. */
export type ZohoAnalyticsDataModelingSchemaDeleteAggregateFormulaConfigInput = {
	/** Controls whether the views, dashboards and other aggregate formulas that refer to this formula are deleted before it is removed. When this is false and dependents exist, the deletion is blocked. */
	deleteDependentViews?: true | false;
};

/** Configuration that controls how dependent views are handled during the deletion. */
export type ZohoAnalyticsDataModelingSchemaDeleteColumnConfigInput = {
	/** Controls whether the dependent views, reports, charts, pivot tables and formulas that refer to this column are deleted along with it. When this is false and dependents exist, the deletion is blocked. */
	deleteDependentViews?: true | false;
};

/** Configuration that controls how the views depending on the formula column are handled during the deletion. */
export type ZohoAnalyticsDataModelingSchemaDeleteFormulaColumnConfigInput = {
	/** Controls whether the reports, charts, pivot tables and other formula columns that refer to this formula are deleted along with it. When this is false and dependents exist, the deletion is blocked. */
	deleteDependentViews?: true | false;
};

/** Configuration that holds the attributes of the aggregate formula to be updated. At least one of `formulaName` or `expression` must be sent - a request carrying only `description`, `synonyms` or `columnPriority` is rejected. */
export type ZohoAnalyticsDataModelingSchemaEditAggregateFormulaConfigInput = {
	/** New display name for the aggregate formula. When this is sent without `expression`, the existing expression is fetched and reapplied unchanged, which performs a pure rename. */
	formulaName?: string;
	/** New aggregate expression, which fully replaces the existing one. */
	expression?: string;
	/** New description for the aggregate formula. */
	description?: string;
	synonyms?: ZohoAnalyticsDataModelingSchemaFormulaSynonymsInput;
	/** Ranking priority of this formula when several metrics could match a natural-language query. */
	columnPriority?: 0 | 1 | 2;
};

/** Configuration that holds the new expression of the formula column, together with any attribute to be updated alongside it. */
export type ZohoAnalyticsDataModelingSchemaEditFormulaColumnConfigInput = {
	/** New formula expression, which fully replaces the existing one. The complete expression must be resent even for a minor change. */
	expression: string;
	/** New display name for the formula column. It is sent as part of the configuration rather than as a separate argument, because the SDK method takes only the formula ID and the expression positionally. */
	formulaName?: string;
	/** New description for the formula column. Resend this explicitly whenever its value matters, because the behaviour of unset optional text fields is not guaranteed to preserve the existing value. */
	description?: string;
};

/** Configuration that holds the new SQL definition and, optionally, the target folder of the query table. The display name and the description of a query table cannot be changed through this API. */
export type ZohoAnalyticsDataModelingSchemaEditQueryTableConfigInput = {
	/** New SQL SELECT statement, which replaces the existing query definition entirely. This is mandatory even when the intent is only to move the query table to another folder, so fetch the current statement using the Get Query Table Details API and resend it unchanged in that case. */
	sqlQuery: string;
	/** ID of the folder into which the query table has to be moved. The query table stays in its current folder when this is omitted. */
	folderId?: number;
};

/** JSONArray of the display names of the formula columns in the source view that have to be copied. Formulas are matched by name, not by ID. */
export type ZohoAnalyticsDataModelingSchemaFormulaColumnNamesInput =
	Array<string>;

/** JSONArray of alternate names and keywords for this metric, used by the natural-language search and insight suggestion features to match user queries to this formula. They do not affect the computed value. */
export type ZohoAnalyticsDataModelingSchemaFormulaSynonymsInput = Array<string>;

/** Configuration that filters, paginates and sorts the list of query tables. Every key is optional - when the whole configuration is omitted, the full list is returned sorted by name in ascending order. */
export type ZohoAnalyticsDataModelingSchemaGetQueryTablesConfigInput = {
	/** Filters the list to the query tables whose display name holds this keyword. The match is a case-insensitive substring match on the name only. */
	keyword?: string;
	/** One-based index of the first record to be returned. Must be sent together with `noOfResult` for pagination to take effect. */
	startIndex?: number;
	/** Number of records to be returned per page. Applied only when `startIndex` is also sent. */
	noOfResult?: number;
	/** Attribute by which the list has to be sorted. */
	sortedColumn?: 0 | 1 | 2;
	/** Direction in which the list has to be sorted. */
	sortedOrder?: 0 | 1;
	/** Filters the list to the query tables created by the user identified by this Zoho User ID. */
	criteriaZuid?: number;
};

/** Configuration that holds the columns whose visibility has to be changed. */
export type ZohoAnalyticsDataModelingSchemaHideShowColumnConfigInput = {
	columnIds: ZohoAnalyticsDataModelingSchemaColumnIdsInput;
};

/** JSONObject that defines the lookup relationship of a column. Both keys are mandatory when this object is sent. */
export type ZohoAnalyticsDataModelingSchemaLookupColumnDesignInput = {
	/** Display name of the parent table that this column refers to. The table must already exist in the workspace. */
	TABLENAME: string;
	/** Name of the column in the parent table that this column refers to. The data types of both columns must be compatible. */
	COLUMNNAME: string;
};

/** Configuration that controls how the views depending on the lookup relationship are handled during the removal. */
export type ZohoAnalyticsDataModelingSchemaRemoveLookupConfigInput = {
	/** Controls whether the reports, charts, pivot tables and query tables that join the two tables through this lookup are deleted along with the relationship. When this is false and such views exist, the removal is blocked. */
	deleteDependentViews?: true | false;
};

/** Configuration that holds the new name of the column. */
export type ZohoAnalyticsDataModelingSchemaRenameColumnConfigInput = {
	/** New display name for the column. Must be unique within the table. */
	columnName: string;
};

/** JSONArray holding the complete, ordered set of column IDs of the table. The position of each ID in the array becomes the new left-to-right display position of that column. Every non-system column of the table must be present - a partial subset is rejected. Duplicate IDs are de-duplicated and… */
export type ZohoAnalyticsDataModelingSchemaReorderColumnIdsInput =
	Array<string>;

/** Configuration that holds the complete, ordered set of column IDs defining the new display order. */
export type ZohoAnalyticsDataModelingSchemaReorderColumnsConfigInput = {
	columns: ZohoAnalyticsDataModelingSchemaReorderColumnIdsInput;
};

/** JSONArray of column IDs to sort by, in order of priority. The first ID is the primary sort key and the remaining IDs are the secondary keys. Mandatory when the sort order is being set. */
export type ZohoAnalyticsDataModelingSchemaSortColumnIdsInput = Array<string>;

/** Configuration that sets or clears the default sort order of the table. Either `columns` together with `sortOrder`, or `resetSort` alone, must be sent - the two modes cannot be combined in a single request. */
export type ZohoAnalyticsDataModelingSchemaSortDataByColumnsConfigInput = {
	columns?: ZohoAnalyticsDataModelingSchemaSortColumnIdsInput;
	/** Sort direction applied to every column listed in `columns`. Mandatory when the sort order is being set. */
	sortOrder?: 1 | 2;
	/** Controls whether every sort setting on the table is cleared. Must not be sent along with `columns` or `sortOrder`. */
	resetSort?: true | false;
};

/** JSONArray of column definitions that make up the table. At least one column has to be provided. */
export type ZohoAnalyticsDataModelingSchemaTableColumnDesignsInput =
	Array<ZohoAnalyticsDataModelingSchemaColumnDesignInput>;

/** JSONObject that holds the complete design definition of the new table. */
export type ZohoAnalyticsDataModelingSchemaTableDesignInput = {
	/** Display name for the new table. Must be unique within the workspace. */
	TABLENAME: string;
	/** Description for the new table. */
	TABLEDESCRIPTION?: string;
	/** Display name of an existing folder in which the table has to be placed. When omitted, the table is placed in the workspace's default folder. */
	FOLDERNAME?: string;
	COLUMNS: ZohoAnalyticsDataModelingSchemaTableColumnDesignsInput;
};

/** JSONObject that overrides the values, range and default of the variable for a specific set of users. The value fields follow the same rules as `defaultData`, and `defaultValue` is optional here. */
export type ZohoAnalyticsDataModelingSchemaUserSpecificVariableDataInput = {
	values?: ZohoAnalyticsDataModelingSchemaVariableValuesInput;
	/** Lower bound of the range for these users, for a Range variable. */
	minValue?: string;
	/** Upper bound of the range for these users, for a Range variable. */
	maxValue?: string;
	/** Increment between the selectable values for these users, for a Range variable. */
	stepSize?: string;
	/** Default value applied for these users. It does not apply to an All Values variable. */
	defaultValue?: string;
	emailIds?: ZohoAnalyticsDataModelingSchemaVariableEmailIdsInput;
	/** Portal domain whose user base this entry applies to. It is relevant only for a White Label or Client Portal workspace that serves several custom domains, and should be omitted for a standard workspace. */
	domainName?: string;
};

/** JSONArray of per-user override entries. Any user whose email address is not listed in one of these entries resolves the variable through `defaultData`. */
export type ZohoAnalyticsDataModelingSchemaUserSpecificVariableDataListInput =
	Array<ZohoAnalyticsDataModelingSchemaUserSpecificVariableDataInput>;

/** Configuration that holds the complete definition of a workspace variable. The Edit Variable API uses the same structure and requires the full definition to be resent, because it replaces rather than patches the variable. */
export type ZohoAnalyticsDataModelingSchemaVariableConfigInput = {
	/** Display name of the variable. Must be unique within the workspace, and the check is case-insensitive. The name cannot start with `system.` or `${`, and cannot end with `}`, because those patterns are reserved for system variables. */
	variableName: string;
	/** Data type that the values of the variable must conform to. A Range variable requires one of the numeric data types, because Range is not supported for text. */
	variableDataType: 1 | 4 | 5 | 6 | 7 | 8;
	/** Determines how the variable resolves a value. - **0** - List. The value is chosen from a fixed set of allowed values, with one default value. - **1** - Range. The value is chosen from a numeric range defined by a minimum, a maximum and a step size, with one default value. - **3** - All Values.… */
	variableType: 0 | 1 | 3;
	defaultData?: ZohoAnalyticsDataModelingSchemaDefaultVariableDataInput;
	userSpecificData?: ZohoAnalyticsDataModelingSchemaUserSpecificVariableDataListInput;
	format?: ZohoAnalyticsDataModelingSchemaVariableFormatInput;
};

/** JSONArray of the email addresses of the users that this override applies to. It cannot be empty, and an address may appear in only one override entry per variable. */
export type ZohoAnalyticsDataModelingSchemaVariableEmailIdsInput =
	Array<string>;

/** JSONObject that holds the display formatting of the value of the variable. The keys that apply depend on `variableDataType` - the currency keys apply only to a Currency variable and `showPercent` only to a Percentage variable. */
export type ZohoAnalyticsDataModelingSchemaVariableFormatInput = {
	/** Alignment used when the value is displayed. */
	alignment?: 'Left' | 'Center' | 'Right';
	/** Number of decimal places to display, for the numeric data types. Send -1 for automatic precision. */
	decimalPlaces?: number;
	/** Controls whether the number is formatted according to the locale settings of the viewing user rather than a fixed format. */
	userLocale?: true | false;
	/** Selector for the thousands grouping symbol, for the numeric data types. The codes depend on the locale of the workspace, and 0 is the default. */
	thousandSeparator?: number;
	/** Selector for the decimal point symbol, for the numeric data types. The codes depend on the locale of the workspace, and 0 is the default full stop. */
	decimalSeparator?: number;
	/** Custom unit label appended to the value, for the numeric data types. Returned as None when no unit is set. */
	units?: string;
	/** Selector for the numbering system used when the value is displayed, such as the standard or the Indian numbering system. */
	numberingType?: number;
	/** Locale-formatted currency symbol, for a Currency variable. */
	currencySymbol?: string;
	/** Controls whether a negative currency value is shown with a minus sign rather than in parentheses, for a Currency variable. */
	showNegativeSign?: true | false;
	/** Controls whether the percent symbol is appended to the displayed value, for a Percentage variable. */
	showPercent?: true | false;
	/** Reserved key inherited from the shared formatting template. It has no effect on a variable, because no date data type is supported. */
	dateFormat?: string;
};

/** JSONArray of the allowed values, for a List variable. The entries are sent as strings even for numeric data types, so that precision is preserved. */
export type ZohoAnalyticsDataModelingSchemaVariableValuesInput = Array<string>;

/** JSONObject with configuration for adding a row. */
export type ZohoAnalyticsDataOperationsAddRowConfigInput = {
	columns: ZohoAnalyticsDataOperationsRowColumnsInput;
	/** Specify this in-case any date field is being added and its format cannot be auto recognized. */
	dateFormat?: string;
	columnDateFormat?: ZohoAnalyticsDataOperationsColumnDateFormatInput;
};

/** JSONObject with configuration to initiate a batch import job that imports the data present in multiple batch files into the specified table. */
export type ZohoAnalyticsDataOperationsBatchImportConfigExistingTableInput = {
	/** Key to identify the batch import job. For the initial request the value should be "start". Every subsequent batch must use the batchKey returned in the response of the first call. */
	batchKey: string;
	/** To mention the completion of batch file upload. - **true** - This is the final batch of the job. The import job is closed once this batch is processed. - **false** - More batches are yet to be uploaded for this job. */
	isLastBatch?: true | false;
	/** Controls the type of import. - **append** - Appends the data into the table. - **truncateadd** - Deletes all existing rows in the table and adds the imported data as a new entry. - **updateadd** - Updates the row if the mentioned column values are matched, else a new entry will be added. */
	importType: 'APPEND' | 'TRUNCATEADD' | 'UPDATEADD';
	/** To specify whether to auto identify the CSV format. - **true** - Auto identify the CSV format. - **false** - Do not auto identify the CSV format. The CSV specific attributes must be sent in this case. > **Note:** The CSV specific attributes - `commentChar`, `delimiter` and `quoted` - are… */
	autoIdentify: true | false;
	/** Controls the action to be taken in case there is an error during import. - **abort** - In case of any error, abort the whole import. - **skiprow** - In case of any error, skip that specific row(s) which has the problem and continue importing the rest. - **setcolumnempty** - In case of any error,… */
	onError?: 'ABORT' | 'SKIPROW' | 'SETCOLUMNEMPTY';
	matchingColumns?: ZohoAnalyticsDataOperationsMatchingColumnsInput;
	selectedColumns?: ZohoAnalyticsDataOperationsSelectedColumnsInput;
	/** Number of rows that are to be skipped from the top in the CSV file being imported. */
	skipTop?: number;
	/** Controls the action to be taken in case there is a thousand separator in the data. */
	thousandSeparator?: 0 | 1 | 2 | 3;
	/** Controls the action to be taken in case there is a decimal separator in the data. */
	decimalSeparator?: 0 | 1;
	/** Specify this in-case any date field is being imported and its format cannot be auto recognized by Zoho Analytics. Refer to the Zoho Analytics date format help page for details on constructing a custom date format. */
	dateFormat?: string;
	columnDateFormat?: ZohoAnalyticsDataOperationsColumnDateFormatInput;
	columnDataTypes?: ZohoAnalyticsDataOperationsColumnDataTypesInput;
	/** A valid URL that should allow the HTTP POST method. The Bulk Import Job's details are posted to this URL on successful completion of the job or on failure of the job. */
	callbackUrl?: string;
	/** If the character mentioned is found at the beginning of the row, the CSV row will be skipped. Mandatory if autoIdentify is set to false. */
	commentChar?: string;
	/** The delimiter character used for separating the fields in a row in the CSV. Mandatory if autoIdentify is set to false. */
	delimiter?: 0 | 1 | 2 | 3;
	/** The text qualifier. Mandatory if autoIdentify is set to false. */
	quoted?: 0 | 1 | 2;
};

/** JSONObject with configuration to initiate a batch import job that creates a new table and imports the data present in multiple batch files into it. */
export type ZohoAnalyticsDataOperationsBatchImportConfigNewTableInput = {
	/** Key to identify the batch import job. For the initial request the value should be "start". Every subsequent batch must use the batchKey returned in the response of the first call. */
	batchKey: string;
	/** To mention the completion of batch file upload. - **true** - This is the final batch of the job. The import job is closed once this batch is processed. - **false** - More batches are yet to be uploaded for this job. */
	isLastBatch?: true | false;
	/** The name of the table. */
	tableName: string;
	/** To specify whether to auto identify the CSV format. - **true** - Auto identify the CSV format. - **false** - Do not auto identify the CSV format. The CSV specific attributes must be sent in this case. > **Note:** The CSV specific attributes - `commentChar`, `delimiter` and `quoted` - are… */
	autoIdentify: true | false;
	/** Controls the action to be taken in case there is an error during import. - **abort** - In case of any error, abort the whole import. - **skiprow** - In case of any error, skip that specific row(s) which has the problem and continue importing the rest. - **setcolumnempty** - In case of any error,… */
	onError?: 'ABORT' | 'SKIPROW' | 'SETCOLUMNEMPTY';
	selectedColumns?: ZohoAnalyticsDataOperationsSelectedColumnsInput;
	/** Number of rows that are to be skipped from the top in the CSV file being imported. */
	skipTop?: number;
	/** Controls the action to be taken in case there is a thousand separator in the data. */
	thousandSeparator?: 0 | 1 | 2 | 3;
	/** Controls the action to be taken in case there is a decimal separator in the data. */
	decimalSeparator?: 0 | 1;
	/** Specify this in-case any date field is being imported and its format cannot be auto recognized by Zoho Analytics. Refer to the Zoho Analytics date format help page for details on constructing a custom date format. */
	dateFormat?: string;
	columnDateFormat?: ZohoAnalyticsDataOperationsColumnDateFormatInput;
	columnDataTypes?: ZohoAnalyticsDataOperationsColumnDataTypesInput;
	/** A valid URL that should allow the HTTP POST method. The Bulk Import Job's details are posted to this URL on successful completion of the job or on failure of the job. */
	callbackUrl?: string;
	/** If the character mentioned is found at the beginning of the row, the CSV row will be skipped. Mandatory if autoIdentify is set to false. */
	commentChar?: string;
	/** The delimiter character used for separating the fields in a row in the CSV. Mandatory if autoIdentify is set to false. */
	delimiter?: 0 | 1 | 2 | 3;
	/** The text qualifier. Mandatory if autoIdentify is set to false. */
	quoted?: 0 | 1 | 2;
};

/** JSONObject with configuration to create an import job that imports data into an existing table. */
export type ZohoAnalyticsDataOperationsBulkImportConfigExistingTableInput =
	| {
			/** If the character mentioned is found at the beginning of the row, the CSV row will be skipped. Mandatory if autoIdentify is set to false. */
			commentChar?: string;
			/** The delimiter character used for separating the fields in a row in the CSV. Mandatory if autoIdentify is set to false. */
			delimiter?: 0 | 1 | 2 | 3;
			/** The text qualifier. Mandatory if autoIdentify is set to false. */
			quoted?: 0 | 1 | 2;
	  }
	| {
			/** Controls how the column names are to be constructed from the JSON file. - **true** - The final key attribute alone will be considered as the column name. - **false** - The column name will be constructed by appending all the parent attributes separated by a dot (.), capturing the full JSON tree… */
			retainColumnNames?: true | false;
	  };

/** JSONObject with configuration to create an import job that creates a new table and imports data into it. */
export type ZohoAnalyticsDataOperationsBulkImportConfigNewTableInput =
	| {
			/** If the character mentioned is found at the beginning of the row, the CSV row will be skipped. Mandatory if autoIdentify is set to false. */
			commentChar?: string;
			/** The delimiter character used for separating the fields in a row in the CSV. Mandatory if autoIdentify is set to false. */
			delimiter?: 0 | 1 | 2 | 3;
			/** The text qualifier. Mandatory if autoIdentify is set to false. */
			quoted?: 0 | 1 | 2;
	  }
	| {
			/** Controls how the column names are to be constructed from the JSON file. - **true** - The final key attribute alone will be considered as the column name. - **false** - The column name will be constructed by appending all the parent attributes separated by a dot (.), capturing the full JSON tree… */
			retainColumnNames?: true | false;
	  };

/** Data type definition for a single column. */
export type ZohoAnalyticsDataOperationsColumnDataTypeInput = {
	/** Name of the column. */
	columnName: string;
	/** The data type to be applied to the column. */
	dataType:
		| 'PLAIN'
		| 'MULTI_LINE'
		| 'EMAIL'
		| 'NUMBER'
		| 'POSITIVE_NUMBER'
		| 'DECIMAL_NUMBER'
		| 'CURRENCY'
		| 'PERCENT'
		| 'DATE'
		| 'BOOLEAN'
		| 'URL'
		| 'AUTO_NUMBER'
		| 'GEO';
	/** The geo role of the column. Applicable only when dataType is GEO. */
	geoRole?: string;
};

/** JSONArray to specify the data type of the new columns created while importing data. */
export type ZohoAnalyticsDataOperationsColumnDataTypesInput =
	Array<ZohoAnalyticsDataOperationsColumnDataTypeInput>;

/** JSONObject with the date column name as key and that column's date format as value. Use this when multiple date columns are sent and each has a different format. */
export type ZohoAnalyticsDataOperationsColumnDateFormatInput = {
	/** The date format of that column, in Java SimpleDateFormat notation. NOTE: key should be an actual date column name in the table. */
	'<column_name>'?: string;
};

/** JSONObject with the connection details of the specified datasource. This is a full replace, not a patch - attributes that are omitted are reset to their defaults rather than preserved, so resend the complete connection definition. Applies only to database style datasources. */
export type ZohoAnalyticsDataOperationsDatasourceConnectionConfigInput = {
	/** Name of the cloud service hosting the database. Matched case-insensitively. */
	serviceName:
		| 'AMAZON RDS'
		| 'AMAZON REDSHIFT'
		| 'MICROSOFT AZURE'
		| 'GOOGLE CLOUD SQL'
		| 'HEROKU POSTGRESQL'
		| 'LOCAL DATABASE'
		| 'SNOWFLAKE'
		| 'AMAZON ATHENA'
		| 'GOOGLE BIG QUERY'
		| 'PANOPLY'
		| 'RACKSPACE CLOUD'
		| 'IBM CLOUD'
		| 'ORACLE CLOUD'
		| 'OTHER CLOUD SERVICES'
		| 'MONGODB ATLAS'
		| 'AMAZON DOCUMENTDB'
		| 'SINGLESTORE'
		| 'DIGITALOCEAN'
		| 'AMAZON LIGHTSAIL'
		| 'YELLOWBRICK'
		| 'DATABRICKS';
	/** Type of the database engine. Mandatory whenever the chosen serviceName supports more than one engine, otherwise the request fails with 8079. A serviceName / databaseType combination that does not exist fails with 18055. Matched case-insensitively. */
	databaseType?:
		| 'AMAZON ATHENA'
		| 'AMAZON AURORA MYSQL'
		| 'AMAZON AURORA POSTGRESQL'
		| 'AMAZON DOCUMENTDB'
		| 'AMAZON VECTOR'
		| 'CACHE'
		| 'CLICKHOUSE'
		| 'COSMOS DB'
		| 'CUBRID'
		| 'DATABRICKS'
		| 'DB2'
		| 'DENODO'
		| 'DERBY'
		| 'DREMIO'
		| 'DRUID'
		| 'EXASOL'
		| 'FILEMAKER'
		| 'GOOGLE BIG QUERY'
		| 'GREENPLUM'
		| 'H2'
		| 'HEROKU POSTGRESQL'
		| 'HFSQL'
		| 'HIVE'
		| 'HSQL'
		| 'INFORMIX'
		| 'INGRES'
		| 'JDBC CONNECTION'
		| 'LOCALFILE'
		| 'MARIADB'
		| 'MEMSQL'
		| 'MONGODB'
		| 'MONGODB BI CONNECTOR'
		| 'MYSQL'
		| 'ODBC CONNECTION'
		| 'OLEDB CONNECTION'
		| 'ORACLE'
		| 'PERVASIVE'
		| 'POSTGRESQL'
		| 'PRESTO DB'
		| 'PROGRESS OPENEDGE'
		| 'REDSHIFT'
		| 'SAP HANA'
		| 'SINGLESTORE'
		| 'SNOWFLAKE'
		| 'SQL DATABASE'
		| 'SQL MANAGED INSTANCE'
		| 'SQLITE'
		| 'SQLSERVER'
		| 'SYBASE'
		| 'SYNAPSE ANALYTICS'
		| 'TERADATA'
		| 'TRINO'
		| 'VERTICA'
		| 'WINDOWS AUTHENTICATION'
		| 'YUGABYTEDB';
	/** The service endpoint or hostname used to identify the cloud database instance. This can be obtained from the management console provided by the respective cloud database service. - **AMAZON ATHENA** - Provide the AWS Region value. - **SNOWFLAKE** - Provide the full name of your account as in… */
	hostName: string;
	/** Database port number. */
	port?: number;
	/** Service provider login username. */
	userName: string;
	/** Service provider login password. */
	password?: string;
	/** The database name as in the cloud service. */
	cloudDatabaseName?: string;
	/** For the SQLSERVER database type, the instance name on which your database is present. If not specified, the default instance is used to establish the connection. */
	instanceName?: string;
	/** Schema to connect to within the database. */
	schemaName?: string;
	/** For the AMAZON ATHENA service, the Amazon S3 location path where the query results are stored. This path should be prefixed by s3://. */
	s3OutputLocation?: string;
	/** For the SNOWFLAKE service, the warehouse name on which your Snowflake database instance is present. Make sure the warehouse is active and the given user has permission to access the database. */
	warehouseName?: string;
	/** For the ORACLE service, the Oracle service name value. */
	sId?: string;
	/** For the GOOGLE BIG QUERY service, the project ID of your BigQuery project. This can be obtained from the dashboard of your Google Cloud console. */
	projectId?: string;
	/** Catalog to connect to. For the DATABRICKS database type the engine's default catalog is used when this is omitted. */
	catalogName?: string;
	/** For the DATABRICKS database type, the HTTP path of the SQL warehouse or cluster. */
	httpPath?: string;
	/** Workgroup name. Applicable to AMAZON ATHENA and Amazon Redshift Serverless. */
	workgroupName?: string;
	/** Region or data location. Applicable to AMAZON ATHENA and GOOGLE BIG QUERY. */
	dataLocation?: string;
	/** Full connection string. Honoured only for MongoDB database types and for the ODBC, OLEDB and HFSQL engines, where it replaces the host, port and credential fields; replaced by the server otherwise. */
	connectionString?: string;
	/** Authentication database. Honoured only for MongoDB database types; replaced by the server otherwise. */
	authSource?: string;
	/** How the connection is expressed. Honoured only for MongoDB database types; for every other engine the value is derived from databaseType and anything sent is replaced. */
	connType?: 1 | 2;
	/** For the GOOGLE BIG QUERY service, the refresh token value. */
	refreshToken?: string;
	/** For the GOOGLE BIG QUERY service, the access token value. */
	accessToken?: string;
	/** Controls whether the connection is established over SSL. - **true** - Use this if your database server is set up to serve encrypted data through SSL. - **false** - Connect without SSL. */
	useSSL?: true | false;
	/** Whether a client SSL certificate is presented when connecting. */
	useSSLCertificate?: true | false;
	/** Whether the connection is tunnelled over SSH. When false, every sshTunnel* attribute is ignored and stored empty. */
	useSSH?: true | false;
	/** SSH tunnel hostname. Required when useSSH is true. */
	sshTunnelHost?: string;
	/** SSH tunnel port. Required when useSSH is true. */
	sshTunnelPort?: number;
	/** SSH tunnel username. Required when useSSH is true. */
	sshTunnelUsername?: string;
	/** SSH tunnel password or key passphrase. Required when useSSH is true. */
	sshTunnelPassword?: string;
	/** SSH tunnel authentication method. Read only when useSSH is true. */
	sshTunnelAuthType?: 0 | 1;
};

/** JSONObject with configuration for deleting rows. Must contain exactly one of the following properties: `criteria` (for selective deletion based on a string expression) or `deleteAllRows` (a boolean to indicate deletion of all rows). */
export type ZohoAnalyticsDataOperationsDeleteRowsConfigInput = {
	/** If criteria is sent, then the rows matching the criteria alone are deleted. */
	criteria?: string;
	/** To delete all the rows in the table. */
	deleteAllRows?: true | false;
};

/** JSONObject with configuration to export data from the specified view. */
export type ZohoAnalyticsDataOperationsExportConfigInput =
	| {
			/** The delimiter character used for separating the fields in a row in the CSV. */
			delimiter?: 0 | 1 | 2 | 3 | 4;
			/** The record delimiter (newline character) to use. */
			recordDelimiter?: 0 | 1 | 2;
			/** The quote character to use for quoting the values. */
			quoted?: 0 | 1;
			/** To include the column names in the first row of the CSV exported. */
			includeHeader?: true | false;
	  }
	| {
			/** To return JSON data as ColumnName - Value pair. */
			keyValueFormat?: true | false;
	  }
	| {
			/** To return XML data as ColumnName - Value pair. */
			keyValueFormat?: true | false;
	  }
	| {
			/** To include the column names as the header row of the exported XLS. */
			includeHeader?: true | false;
	  }
	| {
			/** The size of the paper. */
			paperSize?: 0 | 1 | 2 | 3 | 4 | 5;
			/** To control the orientation. */
			paperStyle?: 'Portrait' | 'Landscape';
			/** To control the title positioning. */
			showTitle?: 0 | 1 | 2;
			/** To control the description positioning. */
			showDesc?: 0 | 1 | 2;
			/** The PDF will be rendered using the specified language. */
			exportLanguage?: 0 | 1 | 2 | 3 | 4;
			/** The top margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			topMargin?: number;
			/** The bottom margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			bottomMargin?: number;
			/** The left margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			leftMargin?: number;
			/** The right margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			rightMargin?: number;
			/** The header or footer value that needs to be generated for each page at the left header position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format "Page… */
			leftHeader?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the center header position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			centerHeader?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the right header position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			rightHeader?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the left footer position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format "Page… */
			leftFooter?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the center footer position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			centerFooter?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the right footer position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			rightFooter?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The custom text for the left header position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			leftHeaderText?: string;
			/** The custom text for the center header position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			centerHeaderText?: string;
			/** The custom text for the right header position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			rightHeaderText?: string;
			/** The custom text for the left footer position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			leftFooterText?: string;
			/** The custom text for the center footer position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			centerFooterText?: string;
			/** The custom text for the right footer position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			rightFooterText?: string;
			/** To control how the column widths are calculated. - **0** - Proportional to the widths set in the view. - **1** - Sized to the content. - **2** - All columns of equal width. */
			columnWidthRatio?: 0 | 1 | 2;
			/** To include the column names as the header row of the exported PDF. */
			includeHeader?: true | false;
	  }
	| {
			/** To control the title positioning. */
			includeTitle?: 0 | 1 | 2;
			/** To control the description positioning. */
			includeDesc?: 0 | 1 | 2;
			/** To control how the column widths are calculated. - **0** - Proportional to the widths set in the view. - **1** - Sized to the content. - **2** - All columns of equal width. */
			columnWidthRatio?: 0 | 1 | 2;
			/** To include the column names as the header row of the exported HTML. */
			includeHeader?: true | false;
	  }
	| {
			/** The width of the image in pixels. Accepts a value between 250 and 2000. */
			width?: number;
			/** The height of the image in pixels. Accepts a value between 200 and 2000. */
			height?: number;
			/** To include the view name in the exported view. */
			title?: true | false;
			/** To include the view description in the exported view. */
			description?: true | false;
			/** Controls whether the legend is to be included in the image generated. */
			legend?: true | false;
			/** The format of the exported image. */
			imageFormat?: 'png' | 'jpg' | 'jpeg';
	  };

/** JSONObject with configuration to create an export job using an SQL SELECT statement. */
export type ZohoAnalyticsDataOperationsExportJobConfigSQLQueryInput =
	| {
			/** The delimiter character used for separating the fields in a row in the CSV. */
			delimiter?: 0 | 1 | 2 | 3 | 4;
			/** The record delimiter (newline character) to use. */
			recordDelimiter?: 0 | 1 | 2;
			/** The quote character to use for quoting the values. */
			quoted?: 0 | 1;
			/** To include the column names in the first row of the CSV exported. */
			includeHeader?: true | false;
	  }
	| {
			/** To return JSON data as ColumnName - Value pair. */
			keyValueFormat?: true | false;
	  }
	| {
			/** To return XML data as ColumnName - Value pair. */
			keyValueFormat?: true | false;
	  }
	| {
			/** To include the column names as the header row of the exported XLS. */
			includeHeader?: true | false;
	  }
	| {
			/** The size of the paper. */
			paperSize?: 0 | 1 | 2 | 3 | 4 | 5;
			/** To control the orientation. */
			paperStyle?: 'Portrait' | 'Landscape';
			/** To control the title positioning. */
			showTitle?: 0 | 1 | 2;
			/** To control the description positioning. */
			showDesc?: 0 | 1 | 2;
			/** The PDF will be rendered using the specified language. */
			exportLanguage?: 0 | 1 | 2 | 3 | 4;
			/** The top margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			topMargin?: number;
			/** The bottom margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			bottomMargin?: number;
			/** The left margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			leftMargin?: number;
			/** The right margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			rightMargin?: number;
			/** The header or footer value that needs to be generated for each page at the left header position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format "Page… */
			leftHeader?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the center header position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			centerHeader?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the right header position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			rightHeader?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the left footer position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format "Page… */
			leftFooter?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the center footer position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			centerFooter?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the right footer position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			rightFooter?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The custom text for the left header position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			leftHeaderText?: string;
			/** The custom text for the center header position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			centerHeaderText?: string;
			/** The custom text for the right header position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			rightHeaderText?: string;
			/** The custom text for the left footer position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			leftFooterText?: string;
			/** The custom text for the center footer position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			centerFooterText?: string;
			/** The custom text for the right footer position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			rightFooterText?: string;
			/** To control how the column widths are calculated. - **0** - Proportional to the widths set in the view. - **1** - Sized to the content. - **2** - All columns of equal width. */
			columnWidthRatio?: 0 | 1 | 2;
			/** To include the column names as the header row of the exported PDF. */
			includeHeader?: true | false;
	  }
	| {
			/** To control the title positioning. */
			includeTitle?: 0 | 1 | 2;
			/** To control the description positioning. */
			includeDesc?: 0 | 1 | 2;
			/** To control how the column widths are calculated. - **0** - Proportional to the widths set in the view. - **1** - Sized to the content. - **2** - All columns of equal width. */
			columnWidthRatio?: 0 | 1 | 2;
			/** To include the column names as the header row of the exported HTML. */
			includeHeader?: true | false;
	  };

/** JSONObject with configuration to create an export job that exports data from the specified view. */
export type ZohoAnalyticsDataOperationsExportJobConfigViewIdInput =
	| {
			/** The delimiter character used for separating the fields in a row in the CSV. */
			delimiter?: 0 | 1 | 2 | 3 | 4;
			/** The record delimiter (newline character) to use. */
			recordDelimiter?: 0 | 1 | 2;
			/** The quote character to use for quoting the values. */
			quoted?: 0 | 1;
			/** To include the column names in the first row of the CSV exported. */
			includeHeader?: true | false;
	  }
	| {
			/** To return JSON data as ColumnName - Value pair. */
			keyValueFormat?: true | false;
	  }
	| {
			/** To return XML data as ColumnName - Value pair. */
			keyValueFormat?: true | false;
	  }
	| {
			/** To include the column names as the header row of the exported XLS. */
			includeHeader?: true | false;
	  }
	| {
			/** The size of the paper. */
			paperSize?: 0 | 1 | 2 | 3 | 4 | 5;
			/** To control the orientation. */
			paperStyle?: 'Portrait' | 'Landscape';
			/** To control the title positioning. */
			showTitle?: 0 | 1 | 2;
			/** To control the description positioning. */
			showDesc?: 0 | 1 | 2;
			/** The PDF will be rendered using the specified language. */
			exportLanguage?: 0 | 1 | 2 | 3 | 4;
			/** To control the zoom factor for the PDF. Accepts a value between 1 and 100. Applicable only for dashboards. */
			zoomFactor?: number;
			/** The top margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			topMargin?: number;
			/** The bottom margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			bottomMargin?: number;
			/** The left margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			leftMargin?: number;
			/** The right margin in inches. Can be a decimal between 0 and 1, for example 0.5. */
			rightMargin?: number;
			/** The header or footer value that needs to be generated for each page at the left header position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format "Page… */
			leftHeader?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the center header position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			centerHeader?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the right header position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			rightHeader?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the left footer position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format "Page… */
			leftFooter?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the center footer position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			centerFooter?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The header or footer value that needs to be generated for each page at the right footer position. - **0** - Leave it blank. - **1** - Include the title. - **2** - Current date and time. - **3** - Include the page number in the format "Page #". - **4** - Include the page number in the format… */
			rightFooter?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
			/** The custom text for the left header position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			leftHeaderText?: string;
			/** The custom text for the center header position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			centerHeaderText?: string;
			/** The custom text for the right header position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			rightHeaderText?: string;
			/** The custom text for the left footer position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			leftFooterText?: string;
			/** The custom text for the center footer position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			centerFooterText?: string;
			/** The custom text for the right footer position. Should be passed only when the corresponding header/footer setting is 5 (CUSTOM). */
			rightFooterText?: string;
			/** To control how the column widths are calculated. - **0** - Proportional to the widths set in the view. - **1** - Sized to the content. - **2** - All columns of equal width. */
			columnWidthRatio?: 0 | 1 | 2;
			/** To include the column names as the header row of the exported PDF. */
			includeHeader?: true | false;
	  }
	| {
			/** To control the title positioning. */
			includeTitle?: 0 | 1 | 2;
			/** To control the description positioning. */
			includeDesc?: 0 | 1 | 2;
			/** To control how the column widths are calculated. - **0** - Proportional to the widths set in the view. - **1** - Sized to the content. - **2** - All columns of equal width. */
			columnWidthRatio?: 0 | 1 | 2;
			/** To include the column names as the header row of the exported HTML. */
			includeHeader?: true | false;
	  }
	| {
			/** The width of the image in pixels. Accepts a value between 250 and 2000. */
			width?: number;
			/** The height of the image in pixels. Accepts a value between 200 and 2000. */
			height?: number;
			/** To include the view name in the exported view. */
			title?: true | false;
			/** To include the view description in the exported view. */
			description?: true | false;
			/** Controls whether the legend is to be included in the image generated. */
			legend?: true | false;
			/** The format of the exported image. */
			imageFormat?: 'png' | 'jpg' | 'jpeg';
	  };

/** JSONObject with configuration for importing data into an existing table. */
export type ZohoAnalyticsDataOperationsImportConfigExistingTableInput =
	| {
			/** If the character mentioned is found at the beginning of the row, the CSV row will be skipped. Mandatory if autoIdentify is set to false. */
			commentChar?: string;
			/** The delimiter character used for separating the fields in a row in the CSV. Mandatory if autoIdentify is set to false. */
			delimiter?: 0 | 1 | 2 | 3;
			/** The text qualifier. Mandatory if autoIdentify is set to false. */
			quoted?: 0 | 1 | 2;
	  }
	| {
			/** Controls how the column names are to be constructed from the JSON file. - **true** - The final key attribute alone will be considered as the column name. - **false** - The column name will be constructed by appending all the parent attributes separated by a dot (.), capturing the full JSON tree… */
			retainColumnNames?: true | false;
	  };

/** JSONObject with configuration for creating a new table and importing data into it. */
export type ZohoAnalyticsDataOperationsImportConfigNewTableInput =
	| {
			/** If the character mentioned is found at the beginning of the row, the CSV row will be skipped. Mandatory if autoIdentify is set to false. */
			commentChar?: string;
			/** The delimiter character used for separating the fields in a row in the CSV. Mandatory if autoIdentify is set to false. */
			delimiter?: 0 | 1 | 2 | 3;
			/** The text qualifier. Mandatory if autoIdentify is set to false. */
			quoted?: 0 | 1 | 2;
	  }
	| {
			/** Controls how the column names are to be constructed from the JSON file. - **true** - The final key attribute alone will be considered as the column name. - **false** - The column name will be constructed by appending all the parent attributes separated by a dot (.), capturing the full JSON tree… */
			retainColumnNames?: true | false;
	  };

/** JSONArray of columns whose values are used for comparison to check whether the data row(s) being imported match an existing row(s) in the table. Matching rows are updated with the values from the imported data; the remaining rows are appended to the table as new rows. Mandatory only when… */
export type ZohoAnalyticsDataOperationsMatchingColumnsInput = Array<string>;

/** JSONObject with the datasource credentials used to refetch data for the specified view. */
export type ZohoAnalyticsDataOperationsRefetchDataConfigInput = {
	/** Selects the fetch mode for database backed tables - cloud and local databases, OData feeds, local files, Analytics workspace tables, Elasticsearch and data lake tables. - **false** - Fetches only the data changed since the last pull. - **true** - Re-reads the source completely. Ignored by file,… */
	isFullFetch?: true | false;
	/** Credential of the source system - username. Required only for FTP/SFTP and web hosted files whose credentials are not stored with the source. */
	userName?: string;
	/** Credential of the source system - password. Required only for FTP/SFTP and web hosted files whose credentials are not stored with the source. */
	password?: string;
};

/** JSONObject with column name as key and the data to be written as value. */
export type ZohoAnalyticsDataOperationsRowColumnsInput = {
	/** The value to be written into that column. NOTE: key should be an actual column name in the table. */
	'<column_name>'?: string;
};

/** JSONArray that controls the columns that need to be imported. */
export type ZohoAnalyticsDataOperationsSelectedColumnsInput = Array<string>;

/** JSONObject with configuration to initiate a data sync for the specified datasource. */
export type ZohoAnalyticsDataOperationsSyncDataConfigInput = {
	/** Credential of the source system - username. Required only for sources that ask for credentials at fetch time, such as FTP/SFTP hosted workbooks and MS Access sources; ignored by every other source type. */
	userName?: string;
	/** Credential of the source system - password. Required only for sources that ask for credentials at fetch time, such as FTP/SFTP hosted workbooks and MS Access sources; ignored by every other source type. */
	password?: string;
	/** Targets one sync interval of the datasource. Mandatory when the datasource has more than one sync interval, otherwise the request fails with 8182. Omit for a single-interval datasource. Read the available values from dataSources[].syncIntervals[].syncIntervalId in the Get Datasources response. */
	syncIntervalId?: string;
};

/** JSONObject with configuration for updating rows. Must contain exactly one of the following properties: `criteria` (for selective update based on a string expression) or `updateAllRows` (a boolean to indicate update of all rows). */
export type ZohoAnalyticsDataOperationsUpdateRowsConfigInput = {
	columns: ZohoAnalyticsDataOperationsRowColumnsInput;
	/** If criteria is sent, then the rows matching the criteria alone are updated. */
	criteria?: string;
	/** To update all the rows in the table. */
	updateAllRows?: true | false;
	/** It controls whether to add a new row with the provided details if the provided criteria doesn't matches with the existing data. */
	addIfNotExist?: true | false;
	/** Specify this in-case any date field is being added and its format cannot be auto recognized. */
	dateFormat?: string;
	columnDateFormat?: ZohoAnalyticsDataOperationsColumnDateFormatInput;
};

/** JSONObject holding the configuration for an Adaptive Boost (AdaBoost) classification model. */
export type ZohoAnalyticsDsmlAdaptiveBoostConfigInput = {
	/** Depth of the tree. Smaller depths keep the trees simple and reduce overfitting. */
	maximumDepth?: number;
	/** Sets the maximum number of leaf nodes in a tree, controlling how complex each tree can become. */
	maximumNodes?: number;
	/** The minimum number of data points required in a leaf node. Larger values make the model smoother and less sensitive to noise. */
	nodeSize?: number;
	/** The total number of trees added to the model. More trees usually improve accuracy but increase training time. */
	numberOfTrees?: number;
};

/** JSONObject holding the hypothetical feature values for which the prediction has to be generated. */
export type ZohoAnalyticsDsmlAutoMLWhatIfAnalysisConfigInput = {
	features: ZohoAnalyticsDsmlWhatIfFeaturesInput;
};

/** JSONObject holding the configuration of the classification algorithms to be used for training the model. At least one algorithm has to be configured. More than one algorithm can be sent in a single request, and a model is built for each algorithm that is configured. */
export type ZohoAnalyticsDsmlClassificationAlgorithmsInput = {
	gradientBoostingClassification?: ZohoAnalyticsDsmlGradientBoostingClassificationConfigInput;
	adaptiveBoost?: ZohoAnalyticsDsmlAdaptiveBoostConfigInput;
	decisionTreeClassification?: ZohoAnalyticsDsmlDecisionTreeClassificationConfigInput;
	randomForestClassification?: ZohoAnalyticsDsmlRandomForestClassificationConfigInput;
	logisticRegression?: ZohoAnalyticsDsmlLogisticRegressionConfigInput;
	linearDiscriminantAnalysis?: ZohoAnalyticsDsmlLinearDiscriminantAnalysisConfigInput;
	maxEntropy?: ZohoAnalyticsDsmlMaxEntropyConfigInput;
};

/** JSONObject holding the configuration of the clustering algorithms to be used for training the model. At least one algorithm has to be configured. More than one algorithm can be sent in a single request, and a model is built for each algorithm that is configured. */
export type ZohoAnalyticsDsmlClusteringAlgorithmsInput = {
	kMeansPP?: ZohoAnalyticsDsmlKMeansPPConfigInput;
	kModes?: ZohoAnalyticsDsmlKModesConfigInput;
	kPrototypes?: ZohoAnalyticsDsmlKPrototypesConfigInput;
	xMeans?: ZohoAnalyticsDsmlXMeansConfigInput;
	gMeans?: ZohoAnalyticsDsmlGMeansConfigInput;
};

/** JSONObject holding the configuration of the AutoML analysis to be created. */
export type ZohoAnalyticsDsmlCreateAutoMLAnalysisConfigInput =
	| {
			algorithms?: ZohoAnalyticsDsmlRegressionAlgorithmsInput;
	  }
	| {
			algorithms?: ZohoAnalyticsDsmlClassificationAlgorithmsInput;
	  }
	| {
			algorithms?: ZohoAnalyticsDsmlClusteringAlgorithmsInput;
	  };

/** JSONObject holding the configuration of the AutoML analysis deployment to be created. */
export type ZohoAnalyticsDsmlCreateAutoMLAnalysisDeploymentConfigInput = {
	/** Unique ID of the input table from which the data will be read for the AutoML analysis deployment. */
	inputTableId: number;
	/** Name of the output table in which the prediction results will be stored. */
	outputTable: string;
	scheduleDetails: ZohoAnalyticsDsmlDeploymentScheduleDetailsInput;
	outputColumns: ZohoAnalyticsDsmlDeploymentOutputColumnsInput;
	/** Name of the column in which the predictions will be generated. */
	predictionColumn: string;
	/** Specifies the server memory configuration used to execute the AutoML deployment job. */
	serverOption: 1 | 2 | 3;
	/** Timezone to be used when scheduling the deployment job. */
	timezone?: string;
	/** Specifies how the prediction results are imported into the output table. - **APPEND** - Adds the prediction results to the output table as new records. - **TRUNCATEADD** - Deletes all the existing rows in the output table and then adds the prediction results. - **UPDATEADD** - Updates the… */
	importType: 'APPEND' | 'TRUNCATEADD' | 'UPDATEADD';
	matchingColumns?: ZohoAnalyticsDsmlDeploymentMatchingColumnsInput;
};

/** JSONObject holding the configuration for a Decision Tree classification model. */
export type ZohoAnalyticsDsmlDecisionTreeClassificationConfigInput = {
	/** The minimum number of data points required to split a node. Higher values make the tree simpler and help avoid overfitting. */
	minimumSampleSplit?: number;
	/** Maximum depth of the tree. Smaller values prevent the model from becoming too complex and overfitting the data. */
	maximumDepth?: number;
};

/** JSONObject holding the configuration for a Decision Tree regression model. */
export type ZohoAnalyticsDsmlDecisionTreeRegressionConfigInput = {
	/** The minimum number of data points required to split a node. Higher values make the tree simpler and help avoid overfitting. */
	minimumSampleSplit?: number;
	/** Maximum depth of the tree. Smaller values prevent the model from becoming too complex and overfitting the data. */
	maximumDepth?: number;
};

/** JSONArray listing the column names used to match the existing records in the output table. This attribute is mandatory only when `importType` is UPDATEADD, and is ignored for the other import types. */
export type ZohoAnalyticsDsmlDeploymentMatchingColumnsInput = Array<string>;

/** JSONArray listing the column names that will be written to the output table as part of the prediction results. A minimum of 1 and a maximum of 100 columns can be sent. */
export type ZohoAnalyticsDsmlDeploymentOutputColumnsInput = Array<string>;

/** JSONObject holding the scheduling configuration used to run the AutoML analysis deployment. The attributes that apply depend on the value of `calendarFrequency`. */
export type ZohoAnalyticsDsmlDeploymentScheduleDetailsInput = {
	/** Defines the frequency at which the deployment job should run. Set this to `none` to create a deployment that is not run on a recurring schedule, and trigger it on demand using the Run AutoML Analysis API. */
	calendarFrequency: 'none' | 'hourly' | 'daily' | 'weekly' | 'monthly';
	/** Specifies the interval for the schedule, based on `calendarFrequency`. For example, when `calendarFrequency` is hourly, an interval of 3 runs the deployment once every 3 hours. */
	interval?: number;
	/** Specifies the hour of the day, from 0 to 23, at which the deployment job should be triggered. */
	hour?: number;
	/** Specifies the hour interval between executions, where applicable. */
	hourInterval?: number;
	/** Specifies the minute within the hour, from 0 to 59, at which the deployment job should be triggered. */
	minute?: number;
	/** Specifies the day of the week on which the deployment job should be triggered. */
	weekDay?: 1 | 2 | 3 | 4 | 5 | 6 | 7;
	/** Specifies the day of the month on which the deployment job should be triggered. Allowed values are 1 to 31, and 99 to indicate the last day of the month. */
	monthDay?:
		| 1
		| 2
		| 3
		| 4
		| 5
		| 6
		| 7
		| 8
		| 9
		| 10
		| 11
		| 12
		| 13
		| 14
		| 15
		| 16
		| 17
		| 18
		| 19
		| 20
		| 21
		| 22
		| 23
		| 24
		| 25
		| 26
		| 27
		| 28
		| 29
		| 30
		| 31
		| 99;
	/** For weekly, the day of the week, 1 = Sunday … 7 = Saturday. For monthly, the day of the month, 1–31, or 99 for the last day of the month. See the caveat below. */
	day?: number;
	/** Number of periods to skip between runs. Defaults to 0 (every period). */
	skipFrequency?: number;
};

/** JSONObject holding the configuration for a G-Means clustering model, which determines k based on a statistical test. */
export type ZohoAnalyticsDsmlGMeansConfigInput = {
	/** The maximum number of clusters to try when the algorithm is allowed to search for an optimal k. */
	kMax?: number;
	/** The maximum number of training steps the model can take to find the best parameters. */
	maximumIterations?: number;
	/** Sets how small the improvement must be before training stops, balancing accuracy and training time. */
	tolerance?: number;
};

/** JSONObject holding the configuration for a Gradient Boosting classification model. */
export type ZohoAnalyticsDsmlGradientBoostingClassificationConfigInput = {
	/** Defines what kind of error the model tries to minimize. */
	lossFunction?:
		| 'LEASTSQUARES'
		| 'QUANTILE'
		| 'LEASTABSOLUTEDEVIATION'
		| 'HUBER';
	/** Depth of the tree. Smaller depths keep the trees simple and reduce overfitting. */
	maximumDepth?: number;
	/** Sets the maximum number of leaf nodes in a tree, controlling how complex each tree can become. */
	maximumNodes?: number;
	/** The minimum number of data points required in a leaf node. Larger values make the model smoother and less sensitive to noise. */
	nodeSize?: number;
	/** The total number of trees added to the model. More trees usually improve accuracy but increase training time. */
	numberOfTrees?: number;
	/** Controls the learning rate, deciding how much each tree contributes to the final prediction. Smaller values learn more slowly but more reliably. */
	shrinkage?: number;
	/** The fraction of the data used to train each tree. Smaller values add randomness and help reduce overfitting. */
	subSample?: number;
};

/** JSONObject holding the configuration for a Gradient Boosting regression model. */
export type ZohoAnalyticsDsmlGradientBoostingRegressionConfigInput = {
	/** Defines what kind of error the model tries to minimize. */
	lossFunction?:
		| 'LEASTSQUARES'
		| 'QUANTILE'
		| 'LEASTABSOLUTEDEVIATION'
		| 'HUBER';
	/** Depth of the tree. Smaller depths keep the trees simple and reduce overfitting. */
	maximumDepth?: number;
	/** Sets the maximum number of leaf nodes in a tree, controlling how complex each tree can become. */
	maximumNodes?: number;
	/** The minimum number of data points required in a leaf node. Larger values make the model smoother and less sensitive to noise. */
	nodeSize?: number;
	/** The total number of trees added to the model. More trees usually improve accuracy but increase training time. */
	numberOfTrees?: number;
	/** Controls the learning rate, deciding how much each tree contributes to the final prediction. Smaller values learn more slowly but more reliably. */
	shrinkage?: number;
	/** The fraction of the data used to train each tree. Smaller values add randomness and help reduce overfitting. */
	subSample?: number;
};

/** JSONObject holding the configuration for a K-Means++ clustering model. */
export type ZohoAnalyticsDsmlKMeansPPConfigInput = {
	/** The number of clusters the algorithm will form when a fixed value of k is provided. */
	clustersCount?: number;
	/** The maximum number of clusters to try when the algorithm is allowed to search for an optimal k. */
	kMax?: number;
	/** Controls whether the model automatically selects the best number of clusters using the Calinski-Harabasz index. */
	chIndexBasedOptimalK?: true | false;
	/** Controls whether the clustering quality metrics are computed after training, which helps evaluate how good the clusters are. */
	calculatePerformanceMetrics?: true | false;
};

/** JSONObject holding the configuration for a K-Modes clustering model, used for categorical data. */
export type ZohoAnalyticsDsmlKModesConfigInput = {
	/** The fixed number of clusters the algorithm will create. */
	clustersCount?: number;
	/** The smallest number of clusters to consider when searching for the best clustering. */
	minimumClusterCount?: number;
	/** The largest number of clusters to consider when searching for the best clustering. */
	maximumClusterCount?: number;
	/** Defines how the difference between categorical data points is calculated - for example, simple matching against frequency-based methods. */
	dissimilarityMeasure?:
		| 'BINARY'
		| 'GLOBAL_FREQUENCY'
		| 'RELATIVE_FREQUENCY'
		| 'JARO_WINKLER'
		| 'LEVENSHTEIN'
		| 'JACCARD';
};

/** JSONObject holding the configuration for a K-Prototypes clustering model, used for mixed numerical and categorical data. */
export type ZohoAnalyticsDsmlKPrototypesConfigInput = {
	/** The number of clusters the algorithm will form when a fixed value of k is provided. */
	clustersCount?: number;
	/** The maximum number of clusters to try when the algorithm is allowed to search for an optimal k. */
	kMax?: number;
	/** Controls whether the model automatically selects the best number of clusters using the Calinski-Harabasz index. */
	chIndexBasedOptimalK?: true | false;
	/** Controls the balance between the numerical and the categorical features. Higher values give more importance to categorical data when forming the clusters. */
	gamma?: number;
};

/** JSONObject holding the configuration for a Lasso regression model. */
export type ZohoAnalyticsDsmlLassoRegressionConfigInput = {
	/** Sets how small the improvement must be before training stops. Smaller values make the model train longer but more precisely. */
	tolerance?: number;
	/** Controls how strongly the coefficients are pushed toward zero. Higher values increase feature selection but can reduce model flexibility. */
	shrinkage?: number;
	/** The maximum number of training steps allowed. Higher values help the model converge when the data is complex. */
	maximumIterations?: number;
};

/** JSONObject holding the configuration for a Linear Discriminant Analysis classification model. */
export type ZohoAnalyticsDsmlLinearDiscriminantAnalysisConfigInput = {
	/** Sets how small the improvement must be before training stops, balancing accuracy and training time. */
	tolerance?: number;
};

/** JSONObject holding the configuration for a Logistic Regression classification model. */
export type ZohoAnalyticsDsmlLogisticRegressionConfigInput = {
	/** Controls the strength of the regularization, helping prevent overfitting by penalizing very large coefficient values. */
	lambda?: number;
	/** The maximum number of training steps the model can take to find the best parameters. */
	maximumIterations?: number;
	/** Sets how small the improvement must be before training stops, balancing accuracy and training time. */
	tolerance?: number;
};

/** JSONObject holding the configuration for a Max Entropy (Multinomial Logistic Regression) classification model. */
export type ZohoAnalyticsDsmlMaxEntropyConfigInput = {
	/** Controls the strength of the regularization, helping prevent overfitting by penalizing very large coefficient values. */
	lambda?: number;
	/** The maximum number of training steps the model can take to find the best parameters. */
	maximumIterations?: number;
	/** Sets how small the improvement must be before training stops, balancing accuracy and training time. */
	tolerance?: number;
};

/** JSONObject holding the configuration for an Ordinary Least Squares regression model. */
export type ZohoAnalyticsDsmlOLSRegressionConfigInput = {
	/** Controls whether the model learns a constant term (bias). When true, the regression line does not have to pass through the origin. When false, the line is forced through zero. */
	intercept?: true | false;
	/** Controls whether the system may switch to a numerically stable alternative when standard OLS fails due to multicollinearity or singular matrices. */
	allowAlternateModel?: true | false;
};

/** JSONObject holding the configuration for a Random Forest classification model. */
export type ZohoAnalyticsDsmlRandomForestClassificationConfigInput = {
	/** The minimum number of data points needed to split a node in each tree. Larger values make the trees more conservative and reduce overfitting. */
	minimumSampleSplit?: number;
	/** Maximum depth of the tree. Limiting the depth keeps the trees simpler and improves generalization. */
	maximumDepth?: number;
	/** The number of decision trees built in the forest. More trees usually improve accuracy but increase training time. */
	numberOfTrees?: number;
};

/** JSONObject holding the configuration for a Random Forest regression model. */
export type ZohoAnalyticsDsmlRandomForestRegressionConfigInput = {
	/** The minimum number of data points needed to split a node in each tree. Larger values make the trees more conservative and reduce overfitting. */
	minimumSampleSplit?: number;
	/** Maximum depth of the tree. Limiting the depth keeps the trees simpler and improves generalization. */
	maximumDepth?: number;
	/** The number of decision trees built in the forest. More trees usually improve accuracy but increase training time. */
	numberOfTrees?: number;
};

/** JSONObject holding the configuration of the regression algorithms to be used for training the model. At least one algorithm has to be configured. More than one algorithm can be sent in a single request, and a model is built for each algorithm that is configured. */
export type ZohoAnalyticsDsmlRegressionAlgorithmsInput = {
	decisionTreeRegression?: ZohoAnalyticsDsmlDecisionTreeRegressionConfigInput;
	randomForestRegression?: ZohoAnalyticsDsmlRandomForestRegressionConfigInput;
	olsRegression?: ZohoAnalyticsDsmlOLSRegressionConfigInput;
	lassoRegression?: ZohoAnalyticsDsmlLassoRegressionConfigInput;
	ridgeRegression?: ZohoAnalyticsDsmlRidgeRegressionConfigInput;
	svmRegressor?: ZohoAnalyticsDsmlSVMRegressorConfigInput;
	gradientBoostingRegression?: ZohoAnalyticsDsmlGradientBoostingRegressionConfigInput;
};

/** JSONObject holding the configuration for a Ridge regression model. */
export type ZohoAnalyticsDsmlRidgeRegressionConfigInput = {
	/** Controls how strongly the coefficients are pushed toward zero. Higher values increase feature selection but can reduce model flexibility. */
	shrinkage?: number;
};

/** JSONObject holding the configuration for a Support Vector Machine regression model. */
export type ZohoAnalyticsDsmlSVMRegressorConfigInput = {
	/** Defines a no-penalty zone in which small prediction errors are ignored, helping the model focus on the larger mistakes. */
	epsilon?: number;
	/** Controls how strictly the model fits the data. Higher values force a closer fit, while lower values allow more flexibility to generalize better. */
	softMargin?: number;
	/** Sets how small the change must be before training stops, balancing training time and precision. */
	tolerance?: number;
	/** The number of times the model goes through the training data. More epochs can improve learning but may increase training time. */
	epochs?: number;
};

/** JSONObject with the feature name as key and the hypothetical value to be used for the What-If analysis as value. */
export type ZohoAnalyticsDsmlWhatIfFeaturesInput = {
	/** The hypothetical value to be used for that feature. NOTE: key should be the name of a feature column from the training dataset. */
	'<column_name>'?: string;
};

/** JSONObject holding the configuration for an X-Means clustering model, an extension of K-Means. */
export type ZohoAnalyticsDsmlXMeansConfigInput = {
	/** The maximum number of clusters to try when the algorithm is allowed to search for an optimal k. */
	kMax?: number;
	/** The maximum number of training steps the model can take to find the best parameters. */
	maximumIterations?: number;
	/** Sets how small the improvement must be before training stops, balancing accuracy and training time. */
	tolerance?: number;
};

/** Email view settings. Present at all while export is disabled → 8195. See emailViews Fields. */
export type ZohoAnalyticsOrgManagementAccessRestrictionEmailViewsInput = {
	/** false stops views in this workspace from being emailed. Cannot be true in the same request that disables export (8195). */
	enabled?: boolean;
	/** true limits email recipients to trustedDomains. Same list requirements as in shareViews. */
	domainRestrictionEnabled?: boolean;
	/** Complete list of trusted domains, 0-100 entries. Replaces the workspace's stored list. */
	trustedDomains?: Array<string>;
};

/** Export settings. Setting enabled to false also disables email views. See exportViews Fields. */
export type ZohoAnalyticsOrgManagementAccessRestrictionExportViewsInput = {
	/** false disables exporting of views and data in this workspace and disables email views. true re-enables export but does not re-enable email views. exportViews has no other attribute, so an empty exportViews object is rejected. */
	enabled: boolean;
};

/** Private link settings. See privateLinks Fields. */
export type ZohoAnalyticsOrgManagementAccessRestrictionPrivateLinksInput = {
	/** false stops private links from being generated in this workspace. Domain attributes cannot be changed while private links are disabled (8194), except to switch the restriction off and clear the list in the same request. */
	enabled?: boolean;
	/** true makes private links prompt for login and admit only users from trustedDomains. Same list requirements as in shareViews. */
	domainRestrictionEnabled?: boolean;
	/** Complete list of trusted domains, 0-100 entries. Replaces the workspace's stored list. */
	trustedDomains?: Array<string>;
};

/** Public view settings. See publicViews Fields. */
export type ZohoAnalyticsOrgManagementAccessRestrictionPublicViewsInput = {
	/** false stops views in this workspace from being made public. Domain attributes cannot be changed while public views are disabled (8194), except to switch the restriction off and clear the list in the same request. */
	enabled?: boolean;
	/** true makes public views prompt for login and admit only users from trustedDomains. Same list requirements as in shareViews. */
	domainRestrictionEnabled?: boolean;
	/** Complete list of trusted domains, 0-100 entries. Replaces the workspace's stored list. */
	trustedDomains?: Array<string>;
};

/** Sharing restriction. See shareViews Fields. */
export type ZohoAnalyticsOrgManagementAccessRestrictionShareViewsInput = {
	/** true allows sharing of views in this workspace only to users from trustedDomains. Turning it on requires at least one trusted domain, sent now or already stored for the workspace (8193). */
	domainRestrictionEnabled?: boolean;
	/** Complete list of trusted domains, 0-100 entries, each a domain such as example.com. Replaces the workspace's stored list; the organisation's list is never copied or merged. See How Section Updates Are Validated for 8192 and 8193. */
	trustedDomains?: Array<string>;
};

/** JSONObject that holds the workspace name, and optionally the view name, to be resolved into IDs. */
export type ZohoAnalyticsOrgManagementGetMetaDetailsConfigInput = {
	/** The exact display name of the workspace to be looked up. The name must match the workspace name as it appears in the Zoho Analytics UI, including case. Maximum length is 50 characters. */
	workspaceName: string;
	/** The exact display name of a view within the workspace. When this is sent, the response additionally holds the ID, type, and description of the view. When it is omitted, only the workspace information is returned. Maximum length is 50 characters. */
	viewName?: string;
};

/** JSONObject that selects the workspaces to scan, pages the result and filters it by dashboard name. Every attribute is optional; omit the whole CONFIG to list the first 100 dashboards across every workspace the caller can see. */
export type ZohoAnalyticsOrgManagementGetOrgDashboardsConfigInput = {
	/** IDs of the workspaces to list dashboards from. Holds 0 to 1,000 entries and at most 10,000 characters in all; duplicates are ignored. Every ID must belong to the organisation named in the header, otherwise the whole request fails with error 7387. The IDs are used as given and are not compared… */
	workspaceIds?: Array<string>;
	/** The page of the result to return. A value outside 1 to 1,000 fails with error 8544. */
	pageNo?: number;
	/** The number of dashboards to return per page. A value outside 1 to 500 fails with error 8544. */
	recordsPerPage?: number;
	/** Returns only the dashboards whose name contains this text. The text is matched as one phrase and is not split on spaces, leading and trailing spaces are trimmed, and the filter is applied before paging. An empty or blank value fails with error 8539; omit the attribute to apply no filter. Maximum… */
	searchKey?: string;
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsOrgManagementUpdateOrgAccessRestrictionsConfigInput = {
	/** Master switch for the organisation. false stops enforcement everywhere, for the organisation and every workspace, without deleting any setting. Cannot be combined with sections when set to false (8200). While the switch is off, sections are accepted only if this attribute is true in the same… */
	accessRestrictionEnabled?: boolean;
	shareViews?: ZohoAnalyticsOrgManagementAccessRestrictionShareViewsInput;
	privateLinks?: ZohoAnalyticsOrgManagementAccessRestrictionPrivateLinksInput;
	publicViews?: ZohoAnalyticsOrgManagementAccessRestrictionPublicViewsInput;
	exportViews?: ZohoAnalyticsOrgManagementAccessRestrictionExportViewsInput;
	emailViews?: ZohoAnalyticsOrgManagementAccessRestrictionEmailViewsInput;
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsOrgManagementUpdateWorkspaceAccessRestrictionsConfigInput =
	{
		/** false gives the workspace its own settings; true makes it follow the organisation. When omitted, the workspace's current mode is kept - which means omitting it on a workspace that follows the organisation is the same as sending true (8199 if sections are present). true cannot be combined with… */
		useOrganizationSettings?: boolean;
		shareViews?: ZohoAnalyticsOrgManagementAccessRestrictionShareViewsInput;
		privateLinks?: ZohoAnalyticsOrgManagementAccessRestrictionPrivateLinksInput;
		publicViews?: ZohoAnalyticsOrgManagementAccessRestrictionPublicViewsInput;
		exportViews?: ZohoAnalyticsOrgManagementAccessRestrictionExportViewsInput;
		emailViews?: ZohoAnalyticsOrgManagementAccessRestrictionEmailViewsInput;
	};

/** Places one column on one shelf of the report. */
export type ZohoAnalyticsReportsDashboardsAxisColumnInput = {
	/** Which shelf the column goes on. Exactly these spellings are accepted; using a type outside its report family raises 8170. `sizeaxis` is lowercase only. */
	type:
		| 'xaxis'
		| 'xAxis'
		| 'XAxis'
		| 'yaxis'
		| 'yAxis'
		| 'YAxis'
		| 'textaxis'
		| 'textAxis'
		| 'coloraxis'
		| 'colorAxis'
		| 'sizeaxis'
		| 'latlng'
		| 'latLng'
		| 'tooltip'
		| 'toolTip'
		| 'custom'
		| 'row'
		| 'column'
		| 'data'
		| 'groupby'
		| 'groupBy'
		| 'summarize';
	/** Column display name. Matched case-insensitively. */
	columnName: string;
	/** Alternative to columnName. */
	columnId?: number;
	/** Table the column belongs to. Required when the column comes from a joined (lookup) table; may be omitted for base-table columns. */
	tableName?: string;
	/** Alternative to tableName. */
	tableId?: number;
	/** Override label for the column. */
	displayName?: string;
	/** Aggregation or date grouping applied to the column. Letters only. Which values apply depends on the column data type and the shelf: see Appendix C of the Reports document. `std` is not a valid axis operation (use `stddev`); `avg` is accepted on charts only (use `average` on a pivot data shelf). */
	operation:
		| 'actual'
		| 'sum'
		| 'min'
		| 'max'
		| 'average'
		| 'avg'
		| 'stddev'
		| 'median'
		| 'mode'
		| 'percentile'
		| 'count'
		| 'variance'
		| 'dc'
		| 'distinctcount'
		| 'measure'
		| 'dimension'
		| 'range'
		| 'geo'
		| 'year'
		| 'quarter'
		| 'month'
		| 'week'
		| 'weekday'
		| 'day'
		| 'hour'
		| 'quarteryear'
		| 'absquarter'
		| 'monthyear'
		| 'absmonth'
		| 'weekyear'
		| 'absweek'
		| 'fulldate'
		| 'datetime'
		| 'maxdate'
		| 'mindate'
		| 'ydc'
		| 'mydc'
		| 'wydc'
		| 'qydc'
		| 'ddc'
		| 'dtdc'
		| 'qdc'
		| 'wdc'
		| 'wddc'
		| 'dmdc'
		| 'hdc'
		| 'mdc';
	/** Sort direction for this shelf entry. */
	sort?: 'asc' | 'desc';
	/** Bin width for `range` grouping on a numeric column. Must be a JSON number: a quoted string raises 8162, an array 8516. */
	rangeSize?: number;
	/** Required when operation is `geo`. Place roles apply to text columns on the X axis only; latitude/longitude to numeric columns. */
	geoRole?:
		| 'continent'
		| 'country'
		| 'state'
		| 'province'
		| 'county'
		| 'district'
		| 'city'
		| 'zipcode'
		| 'airport'
		| 'latitude'
		| 'longitude';
	windowFunction?: ZohoAnalyticsReportsDashboardsWindowFunctionInput;
	format?: ZohoAnalyticsReportsDashboardsColumnFormatInput;
};

/** JSONArray of the drop-field configuration: which column goes on which shelf with which operation. Maximum 1000 entries. */
export type ZohoAnalyticsReportsDashboardsAxisColumnsInput =
	Array<ZohoAnalyticsReportsDashboardsAxisColumnInput>;

/** JSONObject controlling how the values of an axis column are rendered. */
export type ZohoAnalyticsReportsDashboardsColumnFormatInput = {
	/** Format category applied to the column values. */
	type?: 'number' | 'currency' | 'percentage' | 'date' | 'text';
	/** Override label for this column. */
	displayName?: string;
	/** Currency symbol or code shown alongside the value. */
	currencyFormat?: string;
	/** Horizontal alignment of the value within the cell. */
	alignment?: 'left' | 'center' | 'right';
	/** Controls whether a thousand separator is inserted. */
	thousandSeparator?: 0 | 1;
	/** Number of decimal places to display. */
	decimalPlaces?: number;
	/** Character used as the decimal separator. */
	decimalSeparator?: 0 | 1;
	/** Controls whether the currency or percentage symbol is shown. */
	showSymbol?: true | false;
	/** Controls whether an explicit minus sign is shown for negative values. */
	showNegativeSign?: true | false;
	/** Scale suffix applied to large numbers. */
	numberingType?: 0 | 1 | 2 | 3;
	/** Custom unit suffix appended to the value. */
	unitsList?: string;
	/** Label override displayed in the chart legend. */
	displayLabel?: string;
	/** Pattern used to display date values. */
	dateFormat?: string;
	/** Controls whether the viewer's locale is applied when formatting the value. */
	userLocale?: true | false;
};

/** Configuration of the dashboard to be created. Maximum encoded size 5,000,000 characters. Only displayName, description, layout, themes, settings and layoutType are accepted (8542 otherwise). */
export type ZohoAnalyticsReportsDashboardsCreateDashboardConfigInput = {
	/** Name of the dashboard, unique within the workspace (7111). */
	displayName: string;
	/** The card layout as a JSON-encoded string whose decoded form is DashboardLayout. Sending a nested object instead of a string is rejected by schema validation. Max 1,000,000 characters. */
	layout: string;
	/** Free-text description. */
	description?: string;
	themes?: ZohoAnalyticsReportsDashboardsDashboardThemesInput;
	settings?: ZohoAnalyticsReportsDashboardsDashboardSettingsInput;
	/** 1-4 generate a 1/2/3/4-column layout from the view names and content strings in layout, discarding the supplied geometry. Omitted or 0 keeps the layout as submitted. Values outside 1-4 are rejected with 8509. */
	layoutType?: number;
};

/** Configuration of the report to be created. Maximum encoded size 10,000,000 characters. */
export type ZohoAnalyticsReportsDashboardsCreateReportConfigInput = {
	/** Display name of the table, query table or pipeline table the report is built on. */
	baseTableName: string;
	/** The report family. Lowercase only (8509 otherwise). */
	reportType: 'chart' | 'pivot' | 'summary';
	axisColumns: ZohoAnalyticsReportsDashboardsAxisColumnsInput;
	/** Report name, unique within the workspace. Required in practice: omitting it creates an unnamed view and most callers will hit 7016 or 8051. */
	title?: string;
	/** Free-text description. */
	description?: string;
	/** Folder to create the report in; must exist in the workspace (7362). Omitted: the default folder. */
	folderId?: number;
	/** Required in practice when reportType is chart; ignored for pivot and summary. Matched case-insensitively; letters, digits and spaces only. Omitted or empty: the server picks BEST. */
	chartType?:
		| 'area'
		| 'area with points'
		| 'area without points'
		| 'area with markers'
		| 'area without markers'
		| 'smooth area'
		| 'smooth area with points'
		| 'smooth area without points'
		| 'smooth area with markers'
		| 'smooth area without markers'
		| 'stacked area'
		| 'stacked area with points'
		| 'stacked smooth area'
		| 'stacked smooth area with points'
		| 'stacked smooth area without points'
		| 'stacked smooth area with markers'
		| 'stacked smooth area without markers'
		| 'bar'
		| 'horizontal bar'
		| 'stacked bar'
		| 'horizontal stacked bar'
		| 'butterfly'
		| 'line'
		| 'line with points'
		| 'line without points'
		| 'line with markers'
		| 'line without markers'
		| 'smooth line'
		| 'smooth line with points'
		| 'smooth line without points'
		| 'smooth line with markers'
		| 'smooth line without markers'
		| 'step'
		| 'pie'
		| 'ring'
		| 'semi pie'
		| 'semi ring'
		| 'funnel'
		| 'pyramid'
		| 'bubble'
		| 'packed bubble'
		| 'scatter'
		| 'combo'
		| 'combo bar with smooth line'
		| 'map area'
		| 'map filled'
		| 'map bubble'
		| 'map pie'
		| 'map pie bubble'
		| 'map bubble pie'
		| 'map scatter'
		| 'geo heat map'
		| 'web'
		| 'web with fill'
		| 'web without fill'
		| 'heat map'
		| 'table chart';
	/** Merge multiple Y axes onto one shared axis. */
	isAxisMerge?: boolean;
	mergeAxisInfo?: ZohoAnalyticsReportsDashboardsMergeAxisInfoInput;
	filters?: ZohoAnalyticsReportsDashboardsReportFiltersInput;
	userFilters?: ZohoAnalyticsReportsDashboardsUserFiltersInput;
};

/** Per-format export control. Any sub-key you omit is stored as "false". */
export type ZohoAnalyticsReportsDashboardsDashboardAllowExportInput = {
	/** Controls whether CSV export is allowed. */
	csv?: 'true' | 'false';
	/** Controls whether Excel export is allowed. */
	excel?: 'true' | 'false';
	/** Controls whether HTML export is allowed. */
	html?: 'true' | 'false';
	/** Controls whether image export is allowed. */
	image?: 'true' | 'false';
	/** Controls whether PDF export is allowed. */
	pdf?: 'true' | 'false';
	/** Controls whether export to Zoho Sheet is allowed. */
	zohoSheet?: 'true' | 'false';
};

/** JSONObject describing the border of a dashboard card. */
export type ZohoAnalyticsReportsDashboardsDashboardCardBorderInput = {
	/** Border colour. */
	color?: string;
	/** Border width. One value is written to all four edges. */
	width?: number;
};

/** JSONObject styling the title or the description text of a dashboard card. */
export type ZohoAnalyticsReportsDashboardsDashboardCardTextStyleInput = {
	font?: ZohoAnalyticsReportsDashboardsDashboardFontInput;
	border?: ZohoAnalyticsReportsDashboardsDashboardCardBorderInput;
};

/** JSONObject controlling the animation effect applied to the charts on the dashboard. */
export type ZohoAnalyticsReportsDashboardsDashboardChartEffectInput = {
	/** Controls whether a chart effect is applied. Mandatory whenever `chartEffect` is sent. */
	apply: 1 | 2;
	/** Forbidden when apply is 1 (7513), required when apply is 2 (7514). */
	type?: number;
};

/** JSONObject describing a font configuration. */
export type ZohoAnalyticsReportsDashboardsDashboardFontInput = {
	/** Font colour. */
	color?: string;
	/** Font family: letters, digits, spaces, apostrophes, hyphens; max 50. */
	family?: string;
	/** Font size in points. */
	size?: number;
	/** Style applied to the font. */
	style?: 'plain' | 'bold' | 'italic';
};

/** JSONObject configuring a linear gradient, applied when the gradient `mode` is linear. */
export type ZohoAnalyticsReportsDashboardsDashboardGradientLinearInput = {
	/** Angle of the linear gradient, in degrees. */
	angle?: number;
};

/** JSONObject configuring a radial gradient, applied when the gradient `mode` is radial. */
export type ZohoAnalyticsReportsDashboardsDashboardGradientRadialInput = {
	/** Horizontal focal point of the radial gradient. */
	x?: number;
	/** Vertical focal point of the radial gradient. */
	y?: number;
};

/** Accepted but unsupported: passes schema validation and is stored, but its conditional validation is disabled in the current build. Do not depend on it. */
export type ZohoAnalyticsReportsDashboardsDashboardPaletteInput = {
	chart?: ZohoAnalyticsReportsDashboardsDashboardPaletteChartInput;
};

/** JSONObject naming the chart color palette. */
export type ZohoAnalyticsReportsDashboardsDashboardPaletteChartInput = {
	/** Name of the chart color palette. */
	type?: string;
};

/** Viewer behaviour flags. Supplying a partial object writes only those keys (no merge with defaults). Boolean flags are the strings "true" / "false" as shown in the reference samples; the read API returns them in that form. */
export type ZohoAnalyticsReportsDashboardsDashboardSettingsInput = {
	/** Controls whether a global user filter is applied across all cards. */
	enableGlobalUF?: 'true' | 'false';
	/** Controls whether the global value based user filter is enabled. */
	enableGlobalValueUF?: 'true' | 'false';
	/** Controls whether charts are auto-aligned to the grid. */
	smartAlignCharts?: 'true' | 'false';
	allowExport?: ZohoAnalyticsReportsDashboardsDashboardAllowExportInput;
	/** Controls whether contextual chart options are shown to viewers. */
	showContextualOptions?: 'true' | 'false';
	/** Controls whether AI insights can be embedded in the dashboard. */
	allowEmbedInsights?: 'true' | 'false';
	/** Controls whether sort options are shown in viewer mode. */
	enableSortMenu?: 'true' | 'false';
	/** Controls whether charts can act as filters for the other charts on the dashboard. */
	reportAsFilter?: 'true' | 'false';
	/** Controls whether column level options are hidden in viewer mode. */
	hideColumnOptions?: 'true' | 'false';
	/** Controls whether view, update and delete interactions are allowed. */
	allowVUD?: 'true' | 'false';
	/** Controls whether AI powered insights are enabled. */
	allowInsights?: 'true' | 'false';
	/** Controls whether the dashboard is stretched to fill the browser width. */
	fitToWidth?: 'true' | 'false';
	/** Target page layout. Default web. mobile is not a valid value. */
	layoutType?:
		| 'web'
		| 'custom_width'
		| 'tabloid_1056'
		| 'letter_816'
		| 'a4_797'
		| 'a3_1123';
	/** Fixed layout width in pixels. Default "1279". */
	layoutWidth?: string;
	/** Controls whether drill-down on chart data points is enabled. */
	allowDrillDown?: 'true' | 'false';
	/** Controls whether user filter values are applied immediately, without a submit button. */
	applyImmediateUF?: 'true' | 'false';
	/** Controls whether the time-slicer user filter component is enabled. */
	timeSlicer?: 'true' | 'false';
	/** Controls whether the map view is synchronized across the dashboard cards. */
	mapSync?: 'true' | 'false';
	/** Alias of allowExport used as a single master switch. Reads back as allowExport. */
	allowAllExport?: 'true' | 'false';
};

/** JSONObject controlling the styling applied to every card on the dashboard. */
export type ZohoAnalyticsReportsDashboardsDashboardThemeCardInput = {
	/** Card background colour. */
	background?: string;
	/** Opacity of the card background. */
	opacity?: number;
	/** Blur radius applied behind the card. */
	blur?: number;
	/** Corner radius of the card. */
	radius?: number;
	/** Outer margin of the card. */
	margin?: number;
	/** Shadow depth. */
	shadow?: number;
	/** Chart palette preset. */
	paletteType?: number;
	border?: ZohoAnalyticsReportsDashboardsDashboardCardBorderInput;
	title?: ZohoAnalyticsReportsDashboardsDashboardCardTextStyleInput;
	desc?: ZohoAnalyticsReportsDashboardsDashboardCardTextStyleInput;
};

/** Gradient background, applied when type is gradient. Exactly one of linear / radial must be present and must match mode (7492 / 7493 otherwise). */
export type ZohoAnalyticsReportsDashboardsDashboardThemeGradientInput = {
	/** background colour. */
	background?: string;
	/** startColor colour. */
	startColor?: string;
	/** endColor colour. */
	endColor?: string;
	/** Direction mode of the gradient. */
	mode?: 'linear' | 'radial';
	linear?: ZohoAnalyticsReportsDashboardsDashboardGradientLinearInput;
	radial?: ZohoAnalyticsReportsDashboardsDashboardGradientRadialInput;
};

/** JSONObject configuring an image background, applied when the theme `type` is image. */
export type ZohoAnalyticsReportsDashboardsDashboardThemeImageInput = {
	/** URL of the background image. */
	url?: string;
	/** Background colour behind the image. */
	background?: string;
	/** Brightness adjustment applied to the image. */
	brightness?: number;
	/** Contrast adjustment applied to the image. */
	contrast?: number;
	/** Image transparency. */
	transparency?: number;
	/** Flip the image. */
	flip?: boolean;
	/** How the image fits the canvas. */
	fitType?: number;
};

/** JSONObject configuring a solid background, applied when the theme `type` is solid. */
export type ZohoAnalyticsReportsDashboardsDashboardThemeSolidInput = {
	/** Background colour. */
	background?: string;
};

/** Visual theme. Mode A, default theme: send {"default": "true"} (or "unset") and nothing else (7493 otherwise). Mode B, explicit theme: type is mandatory and selects which sub-object is required: solid needs solid.background and card.background; gradient needs… */
export type ZohoAnalyticsReportsDashboardsDashboardThemesInput = {
	/** Resets the theme to the built-in defaults. When it is "true", all other theme attributes are ignored. */
	default?: 'true' | 'unset';
	/** Background fill style of the dashboard. */
	type?: 'solid' | 'gradient' | 'image';
	/** Number of the preset layout theme. */
	layoutType?: number;
	solid?: ZohoAnalyticsReportsDashboardsDashboardThemeSolidInput;
	gradient?: ZohoAnalyticsReportsDashboardsDashboardThemeGradientInput;
	image?: ZohoAnalyticsReportsDashboardsDashboardThemeImageInput;
	font?: ZohoAnalyticsReportsDashboardsDashboardFontInput;
	/** Card styling. Required in mode B. */
	card?: ZohoAnalyticsReportsDashboardsDashboardThemeCardInput;
	chartEffect?: ZohoAnalyticsReportsDashboardsDashboardChartEffectInput;
	palette?: ZohoAnalyticsReportsDashboardsDashboardPaletteInput;
};

/** JSONArray of values the widget falls back to when the viewer clears the selection. */
export type ZohoAnalyticsReportsDashboardsDefaultFilterValuesInput =
	Array<string>;

/** JSONObject carrying extra context about where the filter originated. */
export type ZohoAnalyticsReportsDashboardsFilterAdditionalDetailsInput = {
	/** Where the filter originated. */
	type?: 'userFilter' | 'timeLineFilter' | 'drillThrough' | 'reportAsFilter';
	/** Label shown for the filter. */
	label?: string;
	/** Indicates whether the filter was pushed down from a dashboard. */
	isFromDashboard?: true | false;
	/** ID of the dashboard or view the filter originated from. */
	fromViewId?: number;
};

/** JSONArray of the values the filter matches on, or the ranking specification when `filterType` is ranking. */
export type ZohoAnalyticsReportsDashboardsFilterValuesInput = Array<string>;

/** JSONObject describing a wildcard filter, applied when `filterType` is wildcard. */
export type ZohoAnalyticsReportsDashboardsFilterWildcardInput = {
	criteria?: ZohoAnalyticsReportsDashboardsWildcardCriteriaInput;
	/** How the criteria combine, referenced by 1-based index, wrapped in parentheses: "(1 AND 2 OR 3)". Without the parentheses it is rejected with 8509. */
	expression?: string;
};

/** Configuration controlling which sections of the dashboard are returned. */
export type ZohoAnalyticsReportsDashboardsGetDashboardMetadataConfigInput = {
	/** Which section to return. Exactly one value; comma-separated lists are not accepted (8509). Default all. */
	include?: 'all' | 'layout' | 'themes' | 'settings';
};

/** One group of y-axes merged onto a single scale. */
export type ZohoAnalyticsReportsDashboardsMergeAxisGroupInput = {
	/** Zero-based indexes of the Y-axis columns merged onto one scale. */
	axisIndex?: Array<number>;
	/** Label of the merged axis. */
	labelName?: string;
};

/** JSONArray of Y-axis merge groups, required when isAxisMerge is true (and isAxisMerge must be true whenever this array is non-empty). Maximum 10 entries. */
export type ZohoAnalyticsReportsDashboardsMergeAxisInfoInput =
	Array<ZohoAnalyticsReportsDashboardsMergeAxisGroupInput>;

/** JSONObject defining the moving window used by the movingAvg window function. */
export type ZohoAnalyticsReportsDashboardsMovingCalculationInput = {
	/** Calculation applied over the moving window. */
	calculation?: 'average' | 'sum' | 'min' | 'max';
	/** Number of preceding data points included in the window. */
	previous?: number;
	/** Number of following data points included in the window. */
	next?: number;
	/** Controls whether the current data point is part of the window. */
	includeCurrent?: true | false;
	/** Controls whether null values are counted within the window. */
	includeNull?: true | false;
};

/** One static criterion applied every time the report renders. */
export type ZohoAnalyticsReportsDashboardsReportFilterInput = {
	/** Name of the column the filter operates on. */
	columnName: string;
	/** ID of the column, as an alternative to `columnName`. */
	columnId?: number;
	/** Name of the table the column belongs to. */
	tableName?: string;
	/** ID of the table, as an alternative to `tableName`. */
	tableId?: number;
	/** How the column is interpreted before the criteria is applied. See Appendix D of the Reports document. */
	operation:
		| 'actual'
		| 'measure'
		| 'dimension'
		| 'aggregate'
		| 'sum'
		| 'min'
		| 'max'
		| 'average'
		| 'stddev'
		| 'std'
		| 'count'
		| 'variance'
		| 'dc'
		| 'distinctcount'
		| 'median'
		| 'mode'
		| 'geo'
		| 'range'
		| 'daterange'
		| 'seasonal'
		| 'relative';
	/** Shape of the criteria. Must suit the column type and operation (8167 otherwise). Matched case-insensitively. */
	filterType:
		| 'individualvalues'
		| 'individual'
		| 'range'
		| 'ranking'
		| 'rankingpct'
		| 'wildcard'
		| 'year'
		| 'quarter'
		| 'month'
		| 'week'
		| 'weekday'
		| 'day'
		| 'hour'
		| 'quarteryear'
		| 'absquarter'
		| 'monthyear'
		| 'absmonth'
		| 'weekyear'
		| 'absweek'
		| 'date'
		| 'fulldate'
		| 'datetime'
		| 'daterange'
		| 'common';
	/** Criteria values, as strings. The format depends on filterType: see Appendix E of the Reports document (8168 on mismatch, 8191 for malformed dates). */
	values: ZohoAnalyticsReportsDashboardsFilterValuesInput;
	/** Measure column that drives the rank, for ranking / rankingpct. */
	rankingColumn?: string;
	/** Date sub-grouping applied to the ranking reference column. */
	rankingColumnDateSubType?: string;
	/** true excludes the listed values, false includes them. Must be a JSON boolean (8517 otherwise). */
	exclude: boolean;
	/** Required when filterType is wildcard. */
	wildcard?: ZohoAnalyticsReportsDashboardsFilterWildcardInput;
	additionalDetails?: ZohoAnalyticsReportsDashboardsFilterAdditionalDetailsInput;
};

/** JSONArray of static filter criteria baked into the report. Viewers cannot change them. Maximum 1000 entries. */
export type ZohoAnalyticsReportsDashboardsReportFiltersInput =
	Array<ZohoAnalyticsReportsDashboardsReportFilterInput>;

/** Replacement configuration for an existing dashboard. Only layout, themes, settings and layoutType are accepted; displayName and description raise 8542. Each supplied section is deleted and rewritten in full; an omitted section is left untouched. Maximum encoded size 5,000,000 characters. */
export type ZohoAnalyticsReportsDashboardsUpdateDashboardConfigInput = {
	/** The card layout as a JSON-encoded string whose decoded form is DashboardLayout. Sending a nested object instead of a string is rejected by schema validation. Max 1,000,000 characters. */
	layout?: string;
	themes?: ZohoAnalyticsReportsDashboardsDashboardThemesInput;
	settings?: ZohoAnalyticsReportsDashboardsDashboardSettingsInput;
	/** Triggers auto-layout generation for the supplied layout. */
	layoutType?: number;
};

/** Replacement configuration for an existing report. The report is rebuilt from scratch on every call: omitted filters, userFilters and description are cleared. baseTableName, drillActionConfig and modifiedPaths are not accepted (8542). */
export type ZohoAnalyticsReportsDashboardsUpdateReportConfigInput = {
	/** Must match the stored view type (8021 otherwise). */
	reportType: 'chart' | 'pivot' | 'summary';
	axisColumns: ZohoAnalyticsReportsDashboardsAxisColumnsInput;
	/** Accepted but ignored: the stored display name is kept. A report cannot be renamed through this endpoint. */
	title?: string;
	/** Omitting it clears the existing description. */
	description?: string;
	/** Required in practice when reportType is chart; ignored for pivot and summary. Matched case-insensitively; letters, digits and spaces only. Omitted or empty: the server picks BEST. */
	chartType?:
		| 'area'
		| 'area with points'
		| 'area without points'
		| 'area with markers'
		| 'area without markers'
		| 'smooth area'
		| 'smooth area with points'
		| 'smooth area without points'
		| 'smooth area with markers'
		| 'smooth area without markers'
		| 'stacked area'
		| 'stacked area with points'
		| 'stacked smooth area'
		| 'stacked smooth area with points'
		| 'stacked smooth area without points'
		| 'stacked smooth area with markers'
		| 'stacked smooth area without markers'
		| 'bar'
		| 'horizontal bar'
		| 'stacked bar'
		| 'horizontal stacked bar'
		| 'butterfly'
		| 'line'
		| 'line with points'
		| 'line without points'
		| 'line with markers'
		| 'line without markers'
		| 'smooth line'
		| 'smooth line with points'
		| 'smooth line without points'
		| 'smooth line with markers'
		| 'smooth line without markers'
		| 'step'
		| 'pie'
		| 'ring'
		| 'semi pie'
		| 'semi ring'
		| 'funnel'
		| 'pyramid'
		| 'bubble'
		| 'packed bubble'
		| 'scatter'
		| 'combo'
		| 'combo bar with smooth line'
		| 'map area'
		| 'map filled'
		| 'map bubble'
		| 'map pie'
		| 'map pie bubble'
		| 'map bubble pie'
		| 'map scatter'
		| 'geo heat map'
		| 'web'
		| 'web with fill'
		| 'web without fill'
		| 'heat map'
		| 'table chart';
	/** Merge multiple Y axes onto one shared axis. */
	isAxisMerge?: boolean;
	mergeAxisInfo?: ZohoAnalyticsReportsDashboardsMergeAxisInfoInput;
	filters?: ZohoAnalyticsReportsDashboardsReportFiltersInput;
	userFilters?: ZohoAnalyticsReportsDashboardsUserFiltersInput;
};

/** One interactive filter widget displayed to the viewer of the analysis view. */
export type ZohoAnalyticsReportsDashboardsUserFilterInput = {
	/** Name of the table the filter column belongs to. */
	tableName?: string;
	/** Name of the column the widget filters on. */
	columnName: string;
	/** Mandatory for date and numeric columns; ignored for text columns, which are always actual. Dates: actual, seasonal, relative, range, daterange. Numerics: the aggregate values. */
	operation?:
		| 'actual'
		| 'seasonal'
		| 'relative'
		| 'range'
		| 'daterange'
		| 'sum'
		| 'min'
		| 'max'
		| 'average'
		| 'stddev'
		| 'std'
		| 'count'
		| 'variance'
		| 'dc'
		| 'distinctcount'
		| 'median'
		| 'mode'
		| 'measure'
		| 'dimension'
		| 'aggregate';
	/** Widget type. slider is measure-only; singleSelect / multiSelect are for dimensions and dates; dateRange for the range / daterange operations. A mismatch raises 8250; a missing required compType raises 8253. */
	compType?: 'singleSelect' | 'multiSelect' | 'slider' | 'dateRange';
	/** Criteria shape. Required for measures and for date actual / seasonal operations. */
	filterType?:
		| 'individualvalues'
		| 'individual'
		| 'range'
		| 'ranking'
		| 'rankingpct'
		| 'wildcard'
		| 'year'
		| 'quarter'
		| 'month'
		| 'week'
		| 'weekday'
		| 'day'
		| 'hour'
		| 'quarteryear'
		| 'absquarter'
		| 'monthyear'
		| 'absmonth'
		| 'weekyear'
		| 'absweek'
		| 'date'
		| 'fulldate'
		| 'datetime'
		| 'daterange'
		| 'common';
	/** Whether the filter defaults to "all values". Derived from values when omitted: a non-empty values array implies false. When true, values is ignored. */
	isallval?: boolean;
	/** Selectable / preselected values. Required when isallval is false. */
	values?: ZohoAnalyticsReportsDashboardsFilterValuesInput;
	/** Values preselected on load. Must be a subset of values. */
	defaultFilterValues?: ZohoAnalyticsReportsDashboardsDefaultFilterValuesInput;
	/** Defaults to false. Not allowed with the daterange operation. */
	exclude?: boolean;
	/** Applies to the select-style widgets only. Not applicable to daterange or relative operations (8008). */
	behaviour?: 'ListAllValues' | 'ListOnlyRelevantValues' | 'ListRelevantValues';
};

/** JSONArray of interactive filter widgets rendered alongside the report. Maximum 1000 entries. */
export type ZohoAnalyticsReportsDashboardsUserFiltersInput =
	Array<ZohoAnalyticsReportsDashboardsUserFilterInput>;

/** JSONArray of wildcard match conditions. A maximum of 15 conditions is allowed. */
export type ZohoAnalyticsReportsDashboardsWildcardCriteriaInput =
	Array<ZohoAnalyticsReportsDashboardsWildcardCriterionInput>;

/** One wildcard match condition. */
export type ZohoAnalyticsReportsDashboardsWildcardCriterionInput = {
	/** Match operator. */
	operation?:
		| 'CONTAINS'
		| 'DOES_NOT_CONTAIN'
		| 'IS'
		| 'IS_NOT'
		| 'STARTS_WITH'
		| 'DOES_NOT_START_WITH'
		| 'ENDS_WITH'
		| 'DOES_NOT_END_WITH';
	/** Text to match. */
	value?: string;
};

/** JSONObject applying a table calculation on top of the aggregated value of a measure. */
export type ZohoAnalyticsReportsDashboardsWindowFunctionInput = {
	/** The calculation. Chart reports accept normal, runtotal, pctoftotal, difffrom, pctdifffrom, pctofprevval, hundredpctgrp and movingcalc; pivot reports accept normal, pctofrow, pctofcol, pctofparrow, pctofparcol, pctoftotal, runtotal, difffrom, pctdifffrom and pctofprevval. */
	type?:
		| 'normal'
		| 'runtotal'
		| 'pctoftotal'
		| 'difffrom'
		| 'pctdifffrom'
		| 'pctofprevval'
		| 'hundredpctgrp'
		| 'movingcalc'
		| 'movingcalculation'
		| 'pctofrow'
		| 'pctofcol'
		| 'pctofparrow'
		| 'pctofparcol';
	/** Reference column, required by difffrom, pctdifffrom and movingcalc. */
	baseField?: string;
	/** Name of the table the reference column belongs to. */
	baseTable?: string;
	/** Axis position occupied by the reference field. */
	baseFieldPosition?: 'xAxis' | 'yAxis' | 'row' | 'column';
	/** Aggregation or date grouping applied to the column. Letters only. Which values apply depends on the column data type and the shelf: see Appendix C of the Reports document. `std` is not a valid axis operation (use `stddev`); `avg` is accepted on charts only (use `average` on a pivot data shelf). */
	baseFunction?:
		| 'actual'
		| 'sum'
		| 'min'
		| 'max'
		| 'average'
		| 'avg'
		| 'stddev'
		| 'median'
		| 'mode'
		| 'percentile'
		| 'count'
		| 'variance'
		| 'dc'
		| 'distinctcount'
		| 'measure'
		| 'dimension'
		| 'range'
		| 'geo'
		| 'year'
		| 'quarter'
		| 'month'
		| 'week'
		| 'weekday'
		| 'day'
		| 'hour'
		| 'quarteryear'
		| 'absquarter'
		| 'monthyear'
		| 'absmonth'
		| 'weekyear'
		| 'absweek'
		| 'fulldate'
		| 'datetime'
		| 'maxdate'
		| 'mindate'
		| 'ydc'
		| 'mydc'
		| 'wydc'
		| 'qydc'
		| 'ddc'
		| 'dtdc'
		| 'qdc'
		| 'wdc'
		| 'wddc'
		| 'dmdc'
		| 'hdc'
		| 'mdc';
	/** Target percentile, applicable only with the percentile operation. */
	percentileVal?: number;
	/** Required when type is movingcalc. */
	movingCalculation?: ZohoAnalyticsReportsDashboardsMovingCalculationInput;
};

/** Accepted only here. Re-asserts the Zoho Flow action mappings that already exist on this alert. Every actionConfigId must already be mapped to this alert, otherwise 32000050. See actionsByFlow Fields. */
export type ZohoAnalyticsSchedulesAlertsAlertActionsByFlowInput = {
	/** Flow action configuration id. Must already be mapped to this alert (32000050). Send it as a JSON string, even though Get Alert Configuration returns it as a number - see the note below. */
	actionConfigId: string;
	/** Flow action name, up to 50 characters. Read when the mapping row has to be re-created. */
	actionConfigName?: string;
	/** Id of the connection the action uses, also as a JSON string. Read when the mapping row has to be re-created. */
	connectionId?: string;
};

/** Turns the rule into an anomaly rule. When any rule carries it, every rule must (32000017), and the alert must be on a Chart view (32000019). See anomaly Fields. */
export type ZohoAnalyticsSchedulesAlertsAlertAnomalyInput = {
	/** Name of an anomaly definition configured on the view, taken verbatim from anomalies[].anomalyName of Get View Metadata For Alert. An unknown name is 32000042. This is also what resolves the rule's column, which is why viewColumnIndex must be absent. */
	name: string;
	/** The operator's argument, when the chosen anomaly operator takes one (for example the N of lastNMonths). */
	value?: string;
	/** How matched anomalies are aggregated: top or all. See comboType Values. */
	comboType?: 'top' | 'all';
	/** The number of top anomalies to consider, as a numeric string. Must parse to a positive integer, otherwise 32000021. */
	comboTypeValue: string;
};

/** E-mail notification channel. See email Fields. */
export type ZohoAnalyticsSchedulesAlertsAlertEmailInput = {
	/** E-mail subject line. A blank value is 32000012. */
	subject: string;
	/** E-mail body. HTML is permitted and filtered through AntiSamy. When systemMailId is true a stricter filter that strips all HTML is applied instead. */
	message: string;
	/** Include the workspace admins / DB Owner in the recipient list. */
	notifyAdmins?: boolean;
	/** Explicit recipient addresses. Maximum 25 entries - the request template permits 1,000, but the server refuses more than 25 with 32000007. Blank entries are skipped. */
	emailIds?: Array<string>;
	/** Workspace group ids whose members receive the e-mail, as numeric strings. 1-1000 entries. */
	groupIds?: Array<string>;
	/** Attach or inline the report itself. When true, attachmentType becomes mandatory (8079). */
	includeReport?: boolean;
	/** inline or attachment. Any other value is 8119. Ignored when includeReport is false. See attachmentType Values. */
	attachmentType: 'inline' | 'attachment';
	/** Also attach the dataset filtered to the rows that matched the alert criteria. Independent of includeReport - it may be set on its own. */
	attachFilteredDataset?: boolean;
	/** true sends from the Zoho Analytics system mail id; false sends from the alert creator's address. Organisation-level display-e-mail settings can override this. */
	systemMailId?: boolean;
};

/** In-product (WMS) notification channel. See notification Fields. */
export type ZohoAnalyticsSchedulesAlertsAlertNotificationInput = {
	/** Notify the workspace admins / DB Owner. */
	notifyAdmins: boolean;
	/** Notify every user the view is shared with. */
	notifySharedUsers: boolean;
	/** Notification title. A blank value is 32000012. */
	subject: string;
	/** Notification body. HTML is filtered through AntiSamy. */
	message: string;
};

/** The evaluation rules. 1-10 entries - more is 32000018, none is 32000006. See rules Fields. */
export type ZohoAnalyticsSchedulesAlertsAlertRulesInput = {
	/** The comparison. It must appear in the column's allowedOperators from Get View Metadata For Alert - anything else is 8119. Full catalogue in Appendix E. */
	operator: string;
	/** The column the rule tests, as a viewColumnIndex string. Must be omitted on anomaly rules (32000046); the column is resolved from anomaly.name instead. An index that does not resolve is 32000041. */
	viewColumnIndex: string;
	/** What the column is compared against: constant, column or threshold. It must appear in the column's allowedRuleTypes (8119 otherwise). See type Values. */
	type?: 'constant' | 'column' | 'threshold';
	/** The comparison value(s), always strings, 1-300 entries. How many are required depends on the operator and the column - see the value-shape table below. Supplying values for a no-value operator is 32000047. */
	values?: Array<string>;
	anomaly?: ZohoAnalyticsSchedulesAlertsAlertAnomalyInput;
};

/** How often the alert is evaluated. See scheduleDetails Fields. */
export type ZohoAnalyticsSchedulesAlertsAlertScheduleDetailsInput = {
	/** hourly, daily, weekly, monthly or yearly. Case-insensitive on input, normalised to lower case. Any other value is 8119. See calendarFrequency Values. */
	calendarFrequency: 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly';
	/** "Repeat every N units of calendarFrequency". Permitted values depend on the frequency: hourly → 1, 2, 3, 4, 6 or 12; daily → 1-7; weekly → 1-4; monthly → 1-12; yearly → 1-5. Out of range is 8119. */
	interval: number;
	/** IANA time zone id used to evaluate the schedule - Asia/Kolkata, America/New_York, Europe/London, UTC. An unrecognised id, or an explicit null / empty string, is 32000045. */
	timeZone?: string;
	/** Hour of day, 0-23. Out of range is 8119. Not applicable to hourly (32000052). */
	hour: number;
	/** Minute of hour. Must be a multiple of 5 in the range 0-55; 9 is 8119. Not applicable to hourly. */
	minute: number;
	/** Skip the evaluations that fall on weekend days. You do not choose the days - they are the weekend of the schedule time zone's locale (Sunday for Asia/Kolkata; Saturday and Sunday for America/New_York and UTC; Friday and Saturday for Asia/Riyadh). Applicable only to hourly and daily (32000052… */
	skipWeekends?: boolean;
	/** Days of the week, 1 = Sunday … 7 = Saturday. More than one may be selected ([2, 4] = Monday and Wednesday); a single day is still a one-entry array ([6]). Duplicates are dropped. Applicable only to weekly. */
	weekDays: Array<number>;
	/** Dates of the month, 1-31, or the single-entry list [99] meaning "last day of the month" (99 cannot be combined with other dates). For monthly several dates may be selected ([1, 15]); for yearly the array must carry exactly one entry, because a yearly schedule stores one date per selected month.… */
	monthDays?: Array<number>;
	/** Which occurrence of dayOfWeek within the month: 1 = first … 4 = fourth, 5 = last. Used together with dayOfWeek. Applicable only to monthly and yearly. */
	weekOfMonth?: number;
	/** Day of the week for the "Nth weekday" form, 1 = Sunday … 7 = Saturday. weekOfMonth: 2, dayOfWeek: 3 reads "the second Tuesday of the month". Used together with weekOfMonth. */
	dayOfWeek?: number;
	/** Months in which the alert runs, 1 = January … 12 = December. More than one may be selected ([1, 7]). Applicable only to yearly. */
	months: Array<number>;
};

/** Generic HTTPS webhook channel. See webhook Fields. */
export type ZohoAnalyticsSchedulesAlertsAlertWebhookInput = {
	/** Target URL. Must start with https:// - anything else is 32000025. */
	url: string;
	/** HTTP method used to invoke the webhook. See method Values. */
	method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	/** Raw request body sent with the call. Not parsed or validated. */
	body?: string;
	/** Query / form parameters appended to the request, 0-10 entries. See params and headers Fields. */
	params?: Array<Record<string, ZohoAnalyticsJsonValue>>;
	/** Additional HTTP headers sent with the request, 0-10 entries. Same entry shape as params. See params and headers Fields. */
	headers?: Array<Record<string, ZohoAnalyticsJsonValue>>;
};

/** Accepted only here. Re-asserts the Zoho Flow workflow mappings that already exist on this alert. Every id must already be mapped to this alert, otherwise 32000043 naming all offending ids at once. See workflows Fields. */
export type ZohoAnalyticsSchedulesAlertsAlertWorkflowsInput = {
	/** Workflow id, exactly as returned by workflows[].id of Get Alert Configuration for the same alert. Digits only, up to 20 characters. An id not already mapped to this alert fails with 32000043. */
	id: string;
};

/** JSONArray of the email addresses of the carbon copy recipients. */
export type ZohoAnalyticsSchedulesAlertsCcEmailIdsInput = Array<string>;

/** JSONArray of the IDs of the groups whose participants have to be added as carbon copy recipients. */
export type ZohoAnalyticsSchedulesAlertsCcGroupIdsInput = Array<string>;

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsSchedulesAlertsChangeAlertStatusConfigInput = {
	/** Alert ids whose status changes, as numeric strings. 0-1000 entries; an empty array is accepted and changes nothing. Every id must belong to <workspace-id> and must still exist. */
	alertIds: Array<string>;
	/** The state applied to every id in alertIds: true makes the alert live, false pauses it. There is no per-id state - to enable some and pause others, send two requests. */
	enabled: boolean;
};

/** JSONObject that holds the new status to be applied to the email schedule. */
export type ZohoAnalyticsSchedulesAlertsChangeEmailScheduleStatusConfigInput = {
	/** The new status to be set for the schedule. */
	operation: 'activate' | 'deactivate';
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsSchedulesAlertsCreateAlertConfigInput = {
	/** Display name of the alert. Must be unique within the view (32000011 otherwise) and non-blank (32000005). It can be changed later through Update Alert. */
	alertName: string;
	/** Which slice of the report the rules are evaluated against. Mandatory when the view is a Pivot Table - omitting it there is 8079. For Chart and Summary views it defaults to data. See summaryType Values. */
	summaryType?: 'data' | 'subTotal' | 'grandTotal';
	/** viewColumnIndex of the row-axis column of a Pivot / Summary report. Mandatory when summaryType is subTotal on a Pivot or Summary view (32000044 otherwise); meaningless and ignorable elsewhere. Must resolve to a column of this view (32000041 / 32000029). Send it as a string. */
	rowAxis?: string;
	/** viewColumnIndex of the column-axis column of a Pivot / Summary report. Same validation as rowAxis, but never mandatory. */
	columnAxis?: string;
	/** Boolean expression combining the rules by their 1-based position in rules[]. Allowed tokens are rule numbers, AND, OR, ( and ) - e.g. "(1 AND 2) OR 3". Mandatory when rules has more than one entry (8079 otherwise); with a single rule it defaults to (1). The grammar is validated strictly:… */
	conditionExpression?: string;
	/** When true, a notification is sent only when the alert's state changes (the condition turning true after having been false) rather than on every matching evaluation. */
	notifyOnChange?: boolean;
	/** Accepted but ignored. The server derives it from whether rules[] carries anomaly objects and overwrites whatever you send. It is returned by Get Alert Configuration so that response can be posted back unchanged. */
	isAnomaly?: boolean;
	scheduleDetails: ZohoAnalyticsSchedulesAlertsAlertScheduleDetailsInput;
	email?: ZohoAnalyticsSchedulesAlertsAlertEmailInput;
	notification?: ZohoAnalyticsSchedulesAlertsAlertNotificationInput;
	/** Slack incoming-webhook channel. See slack and msteams Fields. */
	slack?: Record<string, ZohoAnalyticsJsonValue>;
	/** Microsoft Teams incoming-webhook channel. Identical shape to slack. */
	msteams?: Record<string, ZohoAnalyticsJsonValue>;
	webhook?: ZohoAnalyticsSchedulesAlertsAlertWebhookInput;
	/** Rejected by this API with 32000049. Zoho Flow workflow mappings can only be re-asserted through Update Alert, because the mapping cannot exist before the alert does. */
	workflows?: Array<Record<string, ZohoAnalyticsJsonValue>>;
	/** Rejected by this API with 32000049, for the same reason as workflows. */
	actionsByFlow?: Array<Record<string, ZohoAnalyticsJsonValue>>;
	/** The evaluation rules. 1-10 entries - more is 32000018, none is 32000006. See rules Fields. */
	rules: Array<ZohoAnalyticsSchedulesAlertsAlertRulesInput>;
	/** When true (the default) and the alert attaches the report to an e-mail, the view's Data Warning system tags are checked and creation is refused with 8241 if a restricted tag is present. Set it to false to create the alert anyway. It has no effect when no report is attached. */
	validateSystemTags?: boolean;
};

/** JSONObject that holds the configuration of the email schedule to be created. */
export type ZohoAnalyticsSchedulesAlertsCreateEmailScheduleConfigInput = {
	/** Name of the schedule. */
	scheduleName: string;
	viewIds: ZohoAnalyticsSchedulesAlertsScheduleViewIdsInput;
	/** The type of export. */
	exportType: 'CSV' | 'XLS' | 'IMG' | 'PDF' | 'HTML';
	scheduleDetails: ZohoAnalyticsSchedulesAlertsScheduleDetailsInput;
	emailIds?: ZohoAnalyticsSchedulesAlertsScheduleEmailIdsInput;
	groupIds?: ZohoAnalyticsSchedulesAlertsScheduleGroupIdsInput;
	cc?: ZohoAnalyticsSchedulesAlertsScheduleCcInput;
	/** Controls whether the share criteria have to be applied. */
	applyShareCriteria?: true | false;
	/** Controls whether the default user filter has to be applied. */
	applyDefaultUf?: true | false;
	/** Subject of the email. */
	subject?: string;
	/** Message content of the email. */
	message?: string;
	/** Controls whether the request has to be validated against the System Tags applied to the views. Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the views listed in `viewIds`. If any of those views carries… */
	validateSystemTags?: true | false;
	/** When true (the default), the addresses in emailIds are placed in BCC so recipients cannot see one another. Set false to address them in the To line. */
	isBCC?: boolean;
	/** When true, the exported content is rendered inline in the email body instead of being attached as a file. Meaningful for HTML exports. */
	emailAsInline?: boolean;
	/** Dashboard export layout switch. When true, the dashboard is exported in the standard document layout rather than the widget-by-widget layout. Applies to dashboard schedules only. */
	isNormalDbExp?: boolean;
	/** For a tabbed dashboard, restricts delivery to the listed tabs. 0–30 entries. Ignored for other view types. */
	selectedTabs?: Array<string>;
	/** Turns the schedule into a report burst — one personalised email per row of a distribution-list table. See reportBurstConfig Fields. */
	reportBurstConfig?: {
		/** ID of the table holding the distribution list (8040 if not found). */
		zaTableId: number;
		/** ID of the column in that table containing the recipient email address (8041 if not found). */
		emailColumnId: number;
		/** 1–15 report entries, each shaped as below. */
		reports: Array<string>;
		/** ID of the view to include in the burst (8046 if not found). */
		objId: number;
		/** Export format for this report entry. */
		exportFormat: string;
		/** 0 or 1 — how the report is delivered for this entry (8047 if out of range). */
		deliveryMode?: number;
		/** Filter expression applied to this report per recipient. Max 65,535 characters. */
		criteriaExpression?: string;
		/** Position of this report within the email. */
		sortOrder?: number;
		/** 0–10 entries mapping distribution-list columns to report columns. */
		filterColumns?: Array<string>;
		/** Column in the distribution-list table supplying the filter value. */
		criteriaColumnId: number;
		/** Column in the report that the value filters (8045 if not found). */
		targetColumnId: number;
	};
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsSchedulesAlertsDeleteAlertsConfigInput = {
	/** Alert ids to delete, as numeric strings - a bare numeric literal fails. 0-1000 entries; an empty array is accepted and deletes nothing. Every id must belong to <workspace-id> (7319) and must still exist (32000009), and the caller must be permitted to act on each one (7301). */
	alertIds: Array<string>;
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsSchedulesAlertsGetAlertEventsConfigInput = {
	/** Inclusive lower bound, as yyyy-MM-dd HH:mm:ss or yyyy-MM-dd (the time then defaults to 00:00:00.000). Interpreted in the caller's profile time zone. A malformed value is 32000028. */
	fromDate?: string;
	/** Inclusive upper bound, same formats. A date-only value defaults the time to 23:59:59.999. Must be greater than or equal to fromDate, otherwise 8119. */
	toDate?: string;
	/** Outcome filter, 1-3 distinct entries drawn from triggered, notTriggered and error. Duplicates collapse silently. An unknown value, or a non-string entry, is 8119. See Alert Event Statuses. */
	status?: Array<string>;
	/** 1-based page number, 1-100000. */
	pageNo?: number;
	/** Page size, 1-100. A larger value is silently clamped to 100 - compare pageDetails.recordsPerPage against what you asked for. */
	recordsPerPage?: number;
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsSchedulesAlertsRunAlertConfigInput = {
	/** When true (the default) and the alert has an e-mail attachment configured, the view's Data Warning system tags are checked and the run is refused with 8241 (HTTP 409) if a restricted tag is present. Set it to false to run anyway. It has no effect on an alert with no e-mail attachment. */
	validateSystemTags?: boolean;
};

/** JSONObject that holds the individual email addresses and the group IDs of the carbon copy recipients. */
export type ZohoAnalyticsSchedulesAlertsScheduleCcInput = {
	emailIds?: ZohoAnalyticsSchedulesAlertsCcEmailIdsInput;
	groupIds?: ZohoAnalyticsSchedulesAlertsCcGroupIdsInput;
};

/** JSONObject with the detailed information about the schedule, such as the time and the frequency at which it runs. The attributes that apply depend on the `calendarFrequency` value. - **weekDay**, **weekDays** - applicable for weekly schedules. - **weekNumber**, **monthDay**, **monthDays** -… */
export type ZohoAnalyticsSchedulesAlertsScheduleDetailsInput = {
	/** The frequency at which the email schedule has to be triggered. */
	calendarFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
	/** The hour of the day, from 0 to 23, at which the email schedule has to be triggered. */
	hour: number;
	/** The minute within the hour at which the email schedule has to be triggered. Only five-minute intervals are allowed. */
	minute: 0 | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55;
	/** A particular day of the week on which the email schedule has to be triggered. */
	weekDay?: 1 | 2 | 3 | 4 | 5 | 6 | 7;
	weekDays?: ZohoAnalyticsSchedulesAlertsScheduleWeekDaysInput;
	/** The week of the month in which the email schedule has to be triggered. */
	weekNumber?: 1 | 2 | 3 | 4 | 5;
	/** A particular day of the month on which the email schedule has to be triggered. Allowed values are 1 to 31, and 99 to denote the last day of the month. */
	monthDay?: number;
	monthDays?: ZohoAnalyticsSchedulesAlertsScheduleMonthDaysInput;
	months?: ZohoAnalyticsSchedulesAlertsScheduleMonthsInput;
	/** How many periods to skip between runs — 0 means every period, 1 means every other, and so on. The permitted maximum depends on calendarFrequency: 0–6 for daily, 0–3 for weekly, 0–11 for monthly, 0–4 for yearly. */
	skipFrequency?: number;
};

/** JSONArray of the email addresses of the users with whom the views have to be shared. */
export type ZohoAnalyticsSchedulesAlertsScheduleEmailIdsInput = Array<string>;

/** JSONArray of the IDs of the groups available in the workspace. These IDs ensure that the views are shared with all the participants belonging to the specified groups. */
export type ZohoAnalyticsSchedulesAlertsScheduleGroupIdsInput = Array<string>;

/** JSONArray of the days of the month on which the email schedule has to be triggered. Allowed values are 1 to 31, and 99 to denote the last day of the month. */
export type ZohoAnalyticsSchedulesAlertsScheduleMonthDaysInput = Array<number>;

/** JSONArray of the months of the year in which the email schedule has to be triggered. */
export type ZohoAnalyticsSchedulesAlertsScheduleMonthsInput = Array<
	1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
>;

/** JSONArray of the IDs of the views that have to be shared. */
export type ZohoAnalyticsSchedulesAlertsScheduleViewIdsInput = Array<string>;

/** JSONArray of the days of the week on which the email schedule has to be triggered. */
export type ZohoAnalyticsSchedulesAlertsScheduleWeekDaysInput = Array<
	1 | 2 | 3 | 4 | 5 | 6 | 7
>;

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsSchedulesAlertsUpdateAlertConfigInput = {
	/** As in Create Alert. Uniqueness is still enforced within the view, excluding this alert itself. */
	alertName: string;
	/** As in Create Alert. Still mandatory when the alert's view is a Pivot Table. See summaryType Values. */
	summaryType?: string;
	/** As in Create Alert. Mandatory when summaryType is subTotal on a Pivot / Summary view. */
	rowAxis?: string;
	/** As in Create Alert. */
	columnAxis?: string;
	/** As in Create Alert. Mandatory when rules has more than one entry. */
	conditionExpression?: string;
	/** As in Create Alert. Omitting it resets the alert to false. */
	notifyOnChange?: boolean;
	/** Accepted but ignored; derived from rules. */
	isAnomaly?: boolean;
	/** As in Create Alert, parsed as a complete period definition - never merged field-by-field with the stored one. See scheduleDetails Fields. */
	scheduleDetails: Record<string, ZohoAnalyticsJsonValue>;
	/** See email Fields. Omitting it removes the e-mail channel. */
	email?: Record<string, ZohoAnalyticsJsonValue>;
	/** See notification Fields. Omitting it removes the in-app channel. */
	notification?: Record<string, ZohoAnalyticsJsonValue>;
	/** See slack and msteams Fields. Omitting it removes the channel. */
	slack?: Record<string, ZohoAnalyticsJsonValue>;
	/** Same shape as slack. Omitting it removes the channel. */
	msteams?: Record<string, ZohoAnalyticsJsonValue>;
	/** See webhook Fields. Omitting it removes the channel. */
	webhook?: Record<string, ZohoAnalyticsJsonValue>;
	/** Accepted only here. Re-asserts the Zoho Flow workflow mappings that already exist on this alert. Every id must already be mapped to this alert, otherwise 32000043 naming all offending ids at once. See workflows Fields. */
	workflows?: Array<ZohoAnalyticsSchedulesAlertsAlertWorkflowsInput>;
	/** Accepted only here. Re-asserts the Zoho Flow action mappings that already exist on this alert. Every actionConfigId must already be mapped to this alert, otherwise 32000050. See actionsByFlow Fields. */
	actionsByFlow?: Array<ZohoAnalyticsSchedulesAlertsAlertActionsByFlowInput>;
	/** As in Create Alert, 1-10 entries. See rules Fields. */
	rules: Array<Record<string, ZohoAnalyticsJsonValue>>;
	/** As in Create Alert - the Data Warning gate applies to updates too. */
	validateSystemTags?: boolean;
};

/** JSONObject that holds the configuration to be applied to the existing email schedule. */
export type ZohoAnalyticsSchedulesAlertsUpdateEmailScheduleConfigInput = {
	/** Name of the schedule. */
	scheduleName?: string;
	scheduleDetails?: ZohoAnalyticsSchedulesAlertsScheduleDetailsInput;
	emailIds?: ZohoAnalyticsSchedulesAlertsScheduleEmailIdsInput;
	groupIds?: ZohoAnalyticsSchedulesAlertsScheduleGroupIdsInput;
	cc?: ZohoAnalyticsSchedulesAlertsScheduleCcInput;
	/** Subject of the email. */
	subject?: string;
	/** Message content of the email. */
	message?: string;
	/** Controls whether the request has to be validated against the System Tags applied to the views. Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the views shared by this schedule. If any of those views… */
	validateSystemTags?: true | false;
	/** Whether recipients are addressed via BCC. */
	isBCC?: boolean;
	/** For tabbed dashboards, the tabs to deliver. 0–30 entries. */
	selectedTabs?: Array<string>;
	/** Report-burst configuration. See reportBurstConfig Fields. Omitting it removes any existing burst configuration, converting the schedule back to a normal one — this is the one field where omission is not "leave unchanged". */
	reportBurstConfig?: Record<string, ZohoAnalyticsJsonValue>;
};

/** JSONObject that maps a table to the set of its columns for which the permission has to be granted. */
export type ZohoAnalyticsSharePublishColumnPermissionObjectInput = {
	/** Name of the table that holds the columns. */
	tableName?: string;
	/** JSONArray containing the names of the columns in the table. */
	columnNames?: Array<string>;
};

/** Config parameter that controls the permissions granted through the private link, the rows and columns visible through it, and its password and expiry settings. */
export type ZohoAnalyticsSharePublishCreatePrivateUrlConfigInput = {
	/** Filter criteria to be applied on the published view. When a criteria is sent, only the rows matching it are visible; otherwise all the rows are visible. > **Note:** Refer to the filter criteria documentation for details on how to construct a criteria. */
	criteria?: string;
	permissions?: ZohoAnalyticsSharePublishPublishPermissionAttributesInput;
	/** Controls whether a new private key is generated. When true, the previously generated private link is disabled. */
	regenerateKey?: true | false;
	vudColumns?: ZohoAnalyticsSharePublishVUDColumnsInput;
	drillColumns?: ZohoAnalyticsSharePublishDrillColumnsInput;
	/** Controls whether all the columns in the table are included in the underlying data. */
	includeAllColsForVUD?: true | false;
	/** Password that protects the private link. Anyone accessing the link is prompted for it. */
	password?: string;
	/** Controls whether the existing access password of the private link is removed. */
	removePassword?: true | false;
	/** Date on which the private link expires, in yyyy-MM-dd format. */
	expiryDate?: string;
	/** Controls whether the existing validity period of the private link is removed. */
	removeExpiryDate?: true | false;
	/** Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the view specified in the request URI. If that view carries an **Outdated** tag - applied directly, or inherited through lineage from a parent Data Source or… */
	validateSystemTags?: true | false;
	/** Client Portal / White Label domain to build the returned URL on. Only usable by a Client Portal admin of the workspace. Max 200 characters. */
	domainName?: string;
	/** Legacy flag. If true, builds the returned URL on the workspace's configured portal domain without naming it. Requires the caller to be an Organization Admin or Super Admin and a Client Portal admin of the workspace. Prefer domainName. */
	withCustomDomain?: boolean;
};

/** Config parameter that specifies the name of the slideshow, the views it contains, and how it can be accessed. */
export type ZohoAnalyticsSharePublishCreateSlideshowConfigInput = {
	/** Name of the slideshow. */
	slideName: string;
	viewIds: ZohoAnalyticsSharePublishSlideViewIdsInput;
	/** Controls how the slideshow can be accessed. - **0** - Access with login. - **1** - Access without login. - **2** - Sort. */
	accessType?: 0 | 1 | 2;
	/** Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the views listed in `viewIds`. If any of those views carries an **Outdated** tag - applied directly, or inherited through lineage from a parent Data Source… */
	validateSystemTags?: true | false;
};

/** JSONArray of JSONObjects that limits the drill down option to the specified columns from the specified tables. This is valid only when the `drillDown` permission is set to true. */
export type ZohoAnalyticsSharePublishDrillColumnsInput =
	Array<ZohoAnalyticsSharePublishColumnPermissionObjectInput>;

/** Config parameter that controls the permissions carried by the embed URL, the rows and columns visible through it, how the view is rendered, and how long the URL stays valid. */
export type ZohoAnalyticsSharePublishGetEmbedUrlConfigInput = {
	/** Filter criteria to be applied on the embedded view. When a criteria is sent, only the rows matching it are visible; otherwise all the rows are visible. > **Note:** Refer to the filter criteria documentation for details on how to construct a criteria. */
	criteria?: string;
	/** Controls whether the view name is displayed in the embedded mode. */
	includeTitle?: true | false;
	/** Controls whether the view description is displayed in the embedded mode. */
	includeDesc?: true | false;
	/** Controls whether the toolbar is included in the embedded mode. */
	includeToolBar?: true | false;
	/** Controls whether the search box is included in the table. */
	includeSearchBox?: true | false;
	/** Controls whether the data type symbol is included in the table column. */
	includeDatatypeSymbol?: true | false;
	/** Controls the position at which the chart legend is displayed. */
	legendPosition?:
		| 'RIGHT'
		| 'LEFT'
		| 'TOPLEFT'
		| 'TOPRIGHT'
		| 'TOPCENTER'
		| 'BOTTOMLEFT'
		| 'BOTTOMRIGHT'
		| 'BOTTOMCENTER'
		| 'NONE';
	/** Validity period, in seconds, of the generated URL. Once it elapses, the URL stops resolving and a fresh one has to be generated. */
	validityPeriod?: number;
	permissions?: ZohoAnalyticsSharePublishPublishPermissionAttributesInput;
	vudColumns?: ZohoAnalyticsSharePublishVUDColumnsInput;
	drillColumns?: ZohoAnalyticsSharePublishDrillColumnsInput;
	/** Language in which the embedded view is rendered. */
	language?:
		| 'english'
		| 'chinese'
		| 'japanese'
		| 'french'
		| 'italian'
		| 'spanish'
		| 'portuguese'
		| 'portuguese_td'
		| 'german'
		| 'chinese_td'
		| 'dutch'
		| 'russian'
		| 'polish'
		| 'arabic'
		| 'turkish'
		| 'hungarian'
		| 'hebrew'
		| 'swedish'
		| 'korean'
		| 'danish'
		| 'ukranian'
		| 'vietnamies'
		| 'bulgarian'
		| 'croatian'
		| 'czech'
		| 'hindi'
		| 'thai'
		| 'indonesian'
		| 'malay';
	/** Custom domain to be used, so that the embed URL is returned with the corresponding domain address. */
	domainName?: string;
	/** Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the view specified in the request URI. If that view carries an **Outdated** tag - applied directly, or inherited through lineage from a parent Data Source or… */
	validateSystemTags?: true | false;
	/** Exclude model. Applies only when permissions.vud is true. Hides exactly the listed columns from "View Underlying Data" and shows the rest. Same shape as vudColumns. When both are sent, the exclude model wins. */
	vudColumnsToExclude?: Array<string>;
	/** Exclude model. Applies only when permissions.drillDown is true. Excludes exactly the listed columns from drill-down. When both are sent, the exclude model wins. */
	drillColumnsToExclude?: Array<string>;
	/** Legacy flag. Builds the URL on the workspace's configured portal domain without naming it. Requires the caller to be an Organization Admin or Super Admin and a Client Portal admin of the workspace. Prefer domainName. */
	withCustomDomain?: boolean;
	/** Whether the viewer can show/hide columns. Table-type views and tabular reports only. */
	includeShowHideOption?: boolean;
};

/** Config parameter that controls the domain used to build the private URL. */
export type ZohoAnalyticsSharePublishGetPrivateUrlConfigInput = {
	/** Custom domain to be used, so that the private URL is returned with the corresponding domain address. */
	domainName?: string;
	/** Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the view specified in the request URI. If that view carries an **Outdated** tag - applied directly, or inherited through lineage from a parent Data Source or… */
	validateSystemTags?: true | false;
	/** Legacy flag. If true, builds the URL on the workspace's configured portal domain without naming it. Requires the caller to be an Organization Admin or Super Admin and a Client Portal admin of the workspace. Prefer domainName. */
	withCustomDomain?: boolean;
};

/** Config parameter that specifies the views whose shared details have to be fetched. */
export type ZohoAnalyticsSharePublishGetSharedDetailsConfigInput = {
	viewIds: ZohoAnalyticsSharePublishShareViewIdsInput;
};

/** Config parameter that controls how the slideshow is rendered when it is opened through the returned URL. */
export type ZohoAnalyticsSharePublishGetSlideshowUrlConfigInput = {
	/** Controls whether the view name is displayed in the embedded mode. */
	includeTitle?: true | false;
	/** Controls whether the view description is displayed in the embedded mode. */
	includeDesc?: true | false;
	/** Controls whether the social widgets are included in the slide. */
	includeSocialWidgets?: true | false;
	/** Controls whether the slideshow scrolls to the next view automatically. */
	autoplay?: true | false;
	/** Controls whether the slide URL is returned with your custom domain address. */
	withCustomDomain?: true | false;
	/** Time interval, in seconds, at which the views in the slideshow switch. The value must be between 10 and 300. */
	slideInterval?: number;
	/** Accepted by the request template (max 200 characters) but not used by the slideshow URL builder. It has no effect on the returned URL; use withCustomDomain instead. */
	domainName?: string;
};

/** Config parameter that controls who can access the published view, what they are permitted to do with it, and which rows and columns they can see. */
export type ZohoAnalyticsSharePublishMakeViewsPublicConfigInput = {
	/** Controls who can access the view once it is published. - **1** - Public on the web. - **2** - Everyone in the Zoho Analytics Organization. - **3** - Everyone in the Zoho Business Organization. */
	publicPermLevel?: 1 | 2 | 3;
	permissions?: ZohoAnalyticsSharePublishPublishPermissionAttributesInput;
	vudColumns?: ZohoAnalyticsSharePublishVUDColumnsInput;
	drillColumns?: ZohoAnalyticsSharePublishDrillColumnsInput;
	/** Filter criteria to be applied on the published view. When a criteria is sent, only the rows matching it are visible; otherwise all the rows are visible. > **Note:** Refer to the filter criteria documentation for details on how to construct a criteria. */
	criteria?: string;
	/** Applicable only for reports, not for tables. When true, the filter criteria of the parent tables is also taken into account. */
	inheritParentFilterCriteria?: true | false;
	/** Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the view specified in the request URI. If that view carries an **Outdated** tag - applied directly, or inherited through lineage from a parent Data Source or… */
	validateSystemTags?: true | false;
	/** Applies only when permissions.vud is true. If true, "View Underlying Data" shows all columns of the underlying table instead of only the columns involved in the report. */
	includeAllColsForVUD?: boolean;
	/** Client Portal / White Label domain to publish under. Only usable by a Client Portal admin of the workspace; the returned publicUrl is then built on that portal domain instead of the Zoho Analytics domain. Max 200 characters. */
	domainName?: string;
};

/** JSONObject that specifies the permissions granted on the shared views. Each key is a permission and its value controls whether that permission is granted. */
export type ZohoAnalyticsSharePublishPermissionAttributesInput = {
	/** Permission to access the view. This should always be set to true. */
	read: true | false;
	/** Permission to export the view data. */
	export?: true | false;
	/** Permission to view the underlying data. */
	vud?: true | false;
	/** Permission to drill down in a chart. */
	drillDown?: true | false;
	/** Permission to add a row in the table. */
	addRow?: true | false;
	/** Permission to update a row in the table. */
	updateRow?: true | false;
	/** Permission to delete a row in the table. */
	deleteRow?: true | false;
	/** Permission to delete all rows in the table. */
	deleteAllRows?: true | false;
	/** Permission to import data into the table using the APPEND option. */
	importAppend?: true | false;
	/** Permission to import data into the table using the UPDATEADD option. */
	importAddOrUpdate?: true | false;
	/** Permission to import data into the table using the TRUNCATEADD option. */
	importDeleteAllAdd?: true | false;
	/** Permission to share the view with other users. */
	share?: true | false;
	/** Permission to allow commenting in the view. */
	discussion?: true | false;
	/** Permission to import data into the table using the DELETEUPDATEADD option. */
	importDeleteUpdateAdd?: true | false;
	/** Permission to access the insights generated for the view. */
	insight?: true | false;
	/** Restricts "View Underlying Data" to only the columns listed in vudColumns (paired with vud). */
	vudSelectedColumns?: boolean;
	/** Allows drill-through actions from this view into linked views. */
	drillThrough?: boolean;
	/** Allows executing configured drill actions. */
	drillActions?: boolean;
	/** Allows the shared user to view/apply admin-defined report presets. */
	accessAdminPresets?: boolean;
	/** Allows the shared user to create their own report presets. */
	createPreset?: boolean;
};

/** JSONObject that specifies the permissions granted to anyone accessing the published view. Each key is a permission and its value controls whether it is granted. */
export type ZohoAnalyticsSharePublishPublishPermissionAttributesInput = {
	/** Permission to export the data. */
	export?: true | false;
	/** Permission to view the underlying data. */
	vud?: true | false;
	/** Permission to drill down in a chart. */
	drillDown?: true | false;
	/** Permission to enable the Zia Insights option. */
	insight?: true | false;
	/** View/read access. Always granted and always present in the stored configuration — it cannot be switched off. */
	read?: boolean;
	/** Allows drill-through actions from this view into linked views. Public links only — for a private link this field is always forced to false. */
	drillThrough?: boolean;
	/** Allows the visitor to view/apply presets defined by the view's admin/owner. */
	accessAdminPresets?: boolean;
};

/** Config parameter that identifies the users or groups whose sharing has to be removed, and the views to remove it from. Specify either `viewIds` to remove the sharing of particular views, or set `removeAllViews` to true to remove every view shared with the specified users. */
export type ZohoAnalyticsSharePublishRemoveShareConfigInput = {
	emailIds?: ZohoAnalyticsSharePublishShareEmailIdsInput;
	viewIds?: ZohoAnalyticsSharePublishShareViewIdsInput;
	/** Controls whether all the views shared with the specified users are removed. */
	removeAllViews?: true | false;
	/** Name of the domain. Use this to remove the shared views from a white label domain. */
	domainName?: string;
	groupIds?: ZohoAnalyticsSharePublishShareGroupIdsInput;
};

/** JSONArray of JSONObjects that limits the share option to the specified columns from the specified tables. */
export type ZohoAnalyticsSharePublishShareColumnsInput =
	Array<ZohoAnalyticsSharePublishColumnPermissionObjectInput>;

/** JSONArray containing the email addresses of the users for whom the share configuration has to be applied. */
export type ZohoAnalyticsSharePublishShareEmailIdsInput = Array<string>;

/** JSONArray containing the IDs of the groups for which the share configuration has to be applied. */
export type ZohoAnalyticsSharePublishShareGroupIdsInput = Array<string>;

/** JSONArray containing the IDs of the views for which the share configuration has to be applied. */
export type ZohoAnalyticsSharePublishShareViewIdsInput = Array<string>;

/** Config parameter that controls how the views are shared, whom they are shared with, and the permissions granted on them. */
export type ZohoAnalyticsSharePublishShareViewsConfigInput = {
	emailIds?: ZohoAnalyticsSharePublishShareEmailIdsInput;
	viewIds: ZohoAnalyticsSharePublishShareViewIdsInput;
	groupIds?: ZohoAnalyticsSharePublishShareGroupIdsInput;
	permissions?: ZohoAnalyticsSharePublishPermissionAttributesInput;
	/** Filter criteria to be applied while sharing the view. The specified criteria is applied to the reports shared, thereby filtering the data viewed when the report is accessed by the shared user. > **Note:** Refer to the filter criteria documentation for details on how to construct a criteria. */
	criteria?: string;
	/** Applicable only for reports, not for tables. When true, the filter criteria of the parent tables is also taken into account while sharing. */
	inheritParentFilterCriteria?: true | false;
	/** Controls whether the invitation mail is sent to the specified email addresses. */
	inviteMail?: true | false;
	/** Controls whether the invitation mail is copied to you on sharing. */
	inviteMailCCMe?: true | false;
	/** Subject of the invitation mail. */
	mailSubject?: string;
	/** Message body of the invitation mail. */
	mailMessage?: string;
	/** Name of the domain. Use this to share the views to a white label domain. */
	domainName?: string;
	columns?: ZohoAnalyticsSharePublishShareColumnsInput;
	vudColumns?: ZohoAnalyticsSharePublishVUDColumnsInput;
	drillColumns?: ZohoAnalyticsSharePublishDrillColumnsInput;
	/** Controls whether all the columns in the table are included in the underlying data. */
	includeAllColsForVUD?: true | false;
	/** Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the views listed in `viewIds`. If any of those views carries an **Outdated** tag - applied directly, or inherited through lineage from a parent Data Source… */
	validateSystemTags?: true | false;
};

/** JSONArray containing the IDs of the views to be included in the slideshow. */
export type ZohoAnalyticsSharePublishSlideViewIdsInput = Array<string>;

/** Config parameter that controls how the view is rendered when it is accessed in the embedded, public, or private link mode. */
export type ZohoAnalyticsSharePublishUpdatePublishConfigurationsConfigInput = {
	/** Filter criteria applied to the view, thereby filtering the data seen when the view is accessed through the published URL. */
	URLCriteria?: string;
	/** Controls whether the view name is displayed in the embedded mode. */
	includeTitle?: true | false;
	/** Controls whether the view description is displayed in the embedded mode. */
	includeDesc?: true | false;
	/** Controls whether the toolbar is included in the embedded mode. */
	includeToolBar?: true | false;
	/** Controls whether the search box is included in the table. */
	includeSearchBox?: true | false;
	/** Controls whether the data type symbol is included in the table column. */
	includeDatatypeSymbol?: true | false;
	/** Controls whether the social widgets are included in the slide. */
	includeSocialWidgets?: true | false;
	/** Controls whether the workspace is listed in the Zoho Analytics public workspaces page. */
	isListed?: true | false;
	/** Controls the chart rendering mode. When true, the chart is rendered in the interactive mode. */
	isInteractive?: true | false;
	/** Interval, in minutes, after which the view is refreshed automatically. A value of -1 disables the automatic refresh. */
	autoRefresh?: number;
	/** Screen width in pixels. */
	width?: number;
	/** Screen height in pixels. */
	height?: number;
	/** Controls whether the Ask Zia bot is included. */
	includeAskZia?: true | false;
	/** Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the view specified in the request URI. If that view carries an **Outdated** tag - applied directly, or inherited through lineage from a parent Data Source or… */
	validateSystemTags?: true | false;
	/** Let the visitor show/hide columns. Table-type views and tabular reports only. */
	includeShowHideOption?: boolean;
	/** Legend placement for chart views, as an uppercase alphabetic keyword (the API validates only that the value is alphabetic; use the legend positions supported by the chart type, e.g. RIGHT). Ignored for non-chart views. */
	legendPosition?: string;
};

/** Config parameter that carries the updated sharing configuration for the view specified in the request URI. At least one of `emailIds` or `groupIds` must be specified, to identify the users or the groups whose sharing configuration has to be updated. */
export type ZohoAnalyticsSharePublishUpdateSharedDetailsConfigInput = {
	emailIds?: ZohoAnalyticsSharePublishShareEmailIdsInput;
	groupIds?: ZohoAnalyticsSharePublishShareGroupIdsInput;
	columns?: ZohoAnalyticsSharePublishShareColumnsInput;
	permissions?: ZohoAnalyticsSharePublishPermissionAttributesInput;
	/** Filter criteria to be applied while sharing the view. The specified criteria is applied to the reports shared, thereby filtering the data viewed when the report is accessed by the shared user. > **Note:** Refer to the filter criteria documentation for details on how to construct a criteria. */
	criteria?: string;
	/** Applicable only for reports, not for tables. When true, the filter criteria of the parent tables is also taken into account while sharing. */
	inheritParentFilterCriteria?: true | false;
	/** Name of the domain. Use this to share the views to a white label domain. */
	domainName?: string;
	vudColumns?: ZohoAnalyticsSharePublishVUDColumnsInput;
	drillColumns?: ZohoAnalyticsSharePublishDrillColumnsInput;
	/** Controls whether all the columns in the table are included in the underlying data. */
	includeAllColsForVUD?: true | false;
	/** Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the view specified in the request URI. If any of those views carries an **Outdated** tag - applied directly, or inherited through lineage from a parent Data… */
	validateSystemTags?: true | false;
};

/** Config parameter that carries the updated details of the slideshow. Only the attributes sent are updated; the ones omitted retain their current values. */
export type ZohoAnalyticsSharePublishUpdateSlideshowConfigInput = {
	/** New name of the slideshow. */
	slideName?: string;
	viewIds?: ZohoAnalyticsSharePublishSlideViewIdsInput;
	/** Controls whether a new slide key is generated. When true, the link that was generated previously is disabled. */
	regenerateSlideKey?: true | false;
	/** Controls how the slideshow can be accessed. - **0** - Access with login. - **1** - Access without login. - **2** - Sort. */
	accessType?: 0 | 1 | 2;
	/** Applicable only when System Tags are enabled for your organization. When true, the request is validated against the System Tags applied to the views listed in `viewIds`. If any of those views carries an **Outdated** tag - applied directly, or inherited through lineage from a parent Data Source… */
	validateSystemTags?: true | false;
};

/** JSONArray of JSONObjects that limits the view underlying data option to the specified columns from the specified tables. This is valid only when the `vud` permission is set to true. */
export type ZohoAnalyticsSharePublishVUDColumnsInput =
	Array<ZohoAnalyticsSharePublishColumnPermissionObjectInput>;

/** Configuration that controls the users to be reactivated in the organization. */
export type ZohoAnalyticsUserGroupsActivateUsersConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsOrgUserEmailIdsInput;
	/** Custom domain name of the client portal in whose context the activation has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics organization context. */
	domainName?: string;
};

/** Configuration that controls the users to be added to the organization and the role to be assigned to them. */
export type ZohoAnalyticsUserGroupsAddUsersConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsOrgUserEmailIdsInput;
	/** Controls the org-level role assigned to the specified users. - **USER** - Standard user. Can own and manage the workspaces they create, and can access the workspaces shared with them. - **ORGADMIN** - Organization Admin. Can manage users and workspaces across the organization. Can be assigned… */
	role?: 'USER' | 'ORGADMIN' | 'VIEWER';
	/** Custom domain name of the client portal in whose context the addition has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics organization context. */
	domainName?: string;
};

/** Configuration that controls the users to be granted the Workspace Admin role in the workspace. */
export type ZohoAnalyticsUserGroupsAddWorkspaceAdminConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsWorkspaceUserEmailIdsInput;
	/** Custom domain name of the client portal in whose context the promotion has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics domain context. */
	domainName?: string;
	/** Controls whether a notification email has to be sent to each newly added Workspace Admin informing them of their new access. */
	inviteMail?: true | false;
};

/** Configuration that controls the users to be added to the workspace and the workspace-level role to be assigned to them. The users can be supplied either as a flat list that shares a single role, or as groups that each carry their own role and client portal domain. */
export type ZohoAnalyticsUserGroupsAddWorkspaceUsersConfigInput =
	| {
			emailIds: ZohoAnalyticsUserGroupsWorkspaceUserEmailIdsInput;
			/** Controls the workspace-level role assigned to the specified users. - **WORKSPACEADMIN** - Workspace Admin. Has full access to the workspace and can add or remove users, create and delete views, and manage shares. - **USER** - User. Can access the views shared with them, and cannot manage the… */
			role?: string;
			/** Custom domain name of the client portal in whose context the addition has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics domain context. */
			domainName?: string;
	  }
	| {
			users: ZohoAnalyticsUserGroupsAddWorkspaceUsersGroupsInput;
	  };

/** A single group of users to be added to the workspace, along with the role and the client portal domain that apply to that group. */
export type ZohoAnalyticsUserGroupsAddWorkspaceUsersGroupInput = {
	emailIds: ZohoAnalyticsUserGroupsWorkspaceUserEmailIdsInput;
	/** Controls the workspace-level role assigned to the specified users. - **WORKSPACEADMIN** - Workspace Admin. Has full access to the workspace and can add or remove users, create and delete views, and manage shares. - **USER** - User. Can access the views shared with them, and cannot manage the… */
	role?: string;
	/** Custom domain name of the client portal in whose context the addition of this group has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics domain context. */
	domainName?: string;
};

/** JSONArray holding the groups of users to be added to the workspace. A maximum of 20 groups can be sent in a single request. When this is provided, the root level `emailIds`, `role` and `domainName` values are ignored. */
export type ZohoAnalyticsUserGroupsAddWorkspaceUsersGroupsInput =
	Array<ZohoAnalyticsUserGroupsAddWorkspaceUsersGroupInput>;

/** Configuration that controls the users whose org-level role has to be changed and the role to be applied. The same role is applied to every user listed in `emailIds`. */
export type ZohoAnalyticsUserGroupsChangeUserRoleConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsOrgUserEmailIdsInput;
	/** Controls the org-level role assigned to the specified users. - **USER** - Standard user. Can own and manage the workspaces they create, and can access the workspaces shared with them. - **ORGADMIN** - Organization Admin. Can manage users and workspaces across the organization. Can be assigned… */
	role: 'USER' | 'ORGADMIN' | 'VIEWER';
	/** Custom domain name of the client portal in whose context the role change has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics organization context. */
	domainName?: string;
};

/** Configuration that controls the users whose workspace-level role has to be changed and the role to be applied. The users can be supplied either as a flat list that shares a single role, or as groups that each carry their own role and client portal domain. */
export type ZohoAnalyticsUserGroupsChangeWorkspaceUsersRoleConfigInput =
	| {
			emailIds: ZohoAnalyticsUserGroupsWorkspaceUserEmailIdsInput;
			/** Controls the workspace-level role assigned to the specified users. - **WORKSPACEADMIN** - Workspace Admin. Has full access to the workspace and can add or remove users, create and delete views, and manage shares. - **USER** - User. Can access the views shared with them, and cannot manage the… */
			role: string;
			/** Custom domain name of the client portal in whose context the role change has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics domain context. */
			domainName?: string;
	  }
	| {
			users: ZohoAnalyticsUserGroupsChangeWorkspaceUsersRoleGroupsInput;
	  };

/** A single group of users whose workspace-level role has to be changed, along with the role and the client portal domain that apply to that group. */
export type ZohoAnalyticsUserGroupsChangeWorkspaceUsersRoleGroupInput = {
	emailIds: ZohoAnalyticsUserGroupsWorkspaceUserEmailIdsInput;
	/** Controls the workspace-level role assigned to the specified users. - **WORKSPACEADMIN** - Workspace Admin. Has full access to the workspace and can add or remove users, create and delete views, and manage shares. - **USER** - User. Can access the views shared with them, and cannot manage the… */
	role: string;
	/** Custom domain name of the client portal in whose context the role change of this group has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics domain context. */
	domainName?: string;
};

/** JSONArray holding the groups of users whose workspace-level role has to be changed. A maximum of 20 groups can be sent in a single request. */
export type ZohoAnalyticsUserGroupsChangeWorkspaceUsersRoleGroupsInput =
	Array<ZohoAnalyticsUserGroupsChangeWorkspaceUsersRoleGroupInput>;

/** Configuration that controls the users whose workspace access has to be activated or deactivated. */
export type ZohoAnalyticsUserGroupsChangeWorkspaceUsersStatusConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsWorkspaceUserEmailIdsInput;
	/** Controls the status action to be performed on the specified users. The value is case-sensitive. */
	operation: 'activate' | 'deactivate';
	/** Custom domain name of the client portal in whose context the status change has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics domain context. */
	domainName?: string;
};

/** Configuration that defines the custom role to be created. All three attributes are mandatory, and the permissions are validated as a whole against the access type before anything is stored. */
export type ZohoAnalyticsUserGroupsCreateCustomRoleConfigInput = {
	/** Display name of the role. 1 to 30 characters made of letters, digits, spaces, underscore and hyphen only, and unique across the organization including against built-in role names - a clash fails with error 7553. */
	roleName: string;
	/** Access level of the role. It sets a ceiling on the permissions that may be enabled - see CustomRolePermissions. Each level includes everything below it. */
	accessType:
		| 'ALL_DASHBOARDS'
		| 'ALL_REPORTS_AND_DASHBOARDS'
		| 'ALL_DATA_REPORTS_AND_DASHBOARDS';
	permissions: ZohoAnalyticsUserGroupsCustomRolePermissionsInput;
};

/** Configuration that controls the group to be created in the workspace and the initial members to be added to it. */
export type ZohoAnalyticsUserGroupsCreateGroupConfigInput = {
	/** Display name for the new group. It must be unique within the workspace, and an empty or blank value is rejected. */
	groupName: string;
	emailIds: ZohoAnalyticsUserGroupsGroupMemberEmailIdsInput;
	/** Description of the group. It can hold a maximum of 200 characters. When this is not provided, it defaults to an empty string. */
	groupDesc?: string;
	/** Custom domain name of the client portal that the group has to be scoped to. Every email address in `emailIds` must belong to a user within that portal domain. When this is not provided, the group is created in the standard Zoho Analytics domain context. */
	domainName?: string;
	/** Controls whether an invitation email has to be sent to all the initial members of the group informing them of their group access. */
	inviteMail?: true | false;
	/** Custom subject line for the invitation email. Applicable only when `inviteMail` is set to true. It can hold a maximum of 500 characters. When this is not provided, a system generated subject is used. */
	mailSubject?: string;
	/** Custom message body for the invitation email. Basic HTML is supported. Applicable only when `inviteMail` is set to true. It can hold a maximum of 5000 characters. When this is not provided, a system generated message is used. */
	mailMessage?: string;
};

/** Permissions related to creating folders, tables, query tables and formula columns. createFolder is available at every accessType; the other three require ALL_DATA_REPORTS_AND_DASHBOARDS. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRoleCreatePermissionsInput = {
	/** Allows creating folders. Available at every accessType. */
	createFolder?: boolean;
	/** Allows creating tables and importing data into new ones. Requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7575. */
	createTable?: boolean;
	/** Allows creating query tables. Requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7575. */
	createQueryTable?: boolean;
	/** Allows creating formula columns. Requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7575. */
	createFormula?: boolean;
};

/** Permissions related to adding, changing and importing rows. Every flag in this group requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7573. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRoleDataPermissionsInput = {
	/** Allows adding rows to a table. */
	addRow?: boolean;
	/** Allows changing existing rows. */
	modifyRow?: boolean;
	/** Allows deleting rows. Also confers the bulk delete-all-rows capability. */
	deleteRow?: boolean;
	/** Allows importing data in append mode. */
	importAppend?: boolean;
	/** Allows importing data in add-or-update mode. */
	importAddOrUpdate?: boolean;
	/** Allows importing data in delete-all-and-add mode. */
	importDeleteAllAdd?: boolean;
	/** Allows importing data in delete-update-and-add mode. */
	importDeleteUpdateAdd?: boolean;
	/** Allows managing scheduled data deletion. Requires every other flag in this group to be true as well, otherwise error 7577. */
	dataArchives?: boolean;
};

/** Permissions related to viewing and managing the datasource behind a table. Every flag in this group requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7584. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRoleDatasourcePermissionsInput = {
	/** Allows seeing the datasource behind a table. Required by every other flag in this group, otherwise error 7586. */
	viewDatasource?: boolean;
	/** Allows changing datasource connection details. Requires viewDatasource. */
	editDatasource?: boolean;
	/** Allows triggering a data sync. Requires viewDatasource. */
	syncData?: boolean;
	/** Allows building new tables from an existing datasource. Requires viewDatasource and createPermissions.createTable, otherwise error 7585. */
	useDatasource?: boolean;
	/** Allows removing a datasource. Requires viewDatasource. */
	removeDatasource?: boolean;
};

/** Permissions related to changing the design of a view. Requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7574. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRoleDesignPermissionsInput = {
	/** Allows changing the design of a view - formatting, layout and structure. Additionally requires sharePermissions.accessAdminPresets and sharePermissions.createPreset to be true, otherwise error 7578. */
	designModify?: boolean;
};

/** Permissions related to viewing and exploring a view. Available at every accessType. An omitted flag is treated as false, except that read is mandatory. */
export type ZohoAnalyticsUserGroupsCustomRoleInteractionPermissionsInput = {
	/** Allows viewing the shared item. Must always be true - a missing or false value fails with error 7579 before any other rule is evaluated. */
	read?: boolean;
	/** Allows viewing the underlying data of a report. */
	vud?: boolean;
	/** Allows drilling down within a report. */
	drillDown?: boolean;
	/** Allows drilling through to a linked report. */
	drillThrough?: boolean;
	/** Allows running drill actions. */
	drillActions?: boolean;
	/** Allows using the AI and insight features on a view. */
	insight?: boolean;
};

/** Permission definition of a custom role, in up to seven groups of boolean flags. Every flag that is omitted is treated as false, and a group that is left out is entirely disabled - which is why an update must resend the complete object. interactionPermissions.read must always be true (error… */
export type ZohoAnalyticsUserGroupsCustomRolePermissionsInput = {
	createPermissions?: ZohoAnalyticsUserGroupsCustomRoleCreatePermissionsInput;
	dataPermissions?: ZohoAnalyticsUserGroupsCustomRoleDataPermissionsInput;
	designPermissions?: ZohoAnalyticsUserGroupsCustomRoleDesignPermissionsInput;
	interactionPermissions?: ZohoAnalyticsUserGroupsCustomRoleInteractionPermissionsInput;
	sharePermissions?: ZohoAnalyticsUserGroupsCustomRoleSharePermissionsInput;
	publishPermissions?: ZohoAnalyticsUserGroupsCustomRolePublishPermissionsInput;
	datasourcePermissions?: ZohoAnalyticsUserGroupsCustomRoleDatasourcePermissionsInput;
};

/** Permissions related to exporting, email schedules, data alerts, slideshows and public views. Every flag except manageDataAlerts and allDataAlertsAccess is available at every accessType; those two need ALL_REPORTS_AND_DASHBOARDS or higher, otherwise error 7576. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRolePublishPermissionsInput = {
	/** Allows exporting view data. Required when manageEmailSchedules is enabled. */
	export?: boolean;
	/** Allows creating and editing email schedules. Requires export to be true, otherwise error 7559. */
	manageEmailSchedules?: boolean;
	/** Widens manageEmailSchedules from the schedules the user created to every email schedule. Has no effect unless manageEmailSchedules is true. */
	allEmailSchedulesAccess?: boolean;
	/** Allows creating and editing data alerts. Requires accessType ALL_REPORTS_AND_DASHBOARDS or higher, otherwise error 7576. */
	manageDataAlerts?: boolean;
	/** Widens manageDataAlerts from the alerts the user created to every data alert. Has no effect unless manageDataAlerts is true. Requires accessType ALL_REPORTS_AND_DASHBOARDS or higher. */
	allDataAlertsAccess?: boolean;
	/** Allows creating slideshows from dashboards. */
	createSlideshow?: boolean;
	/** Allows making a view publicly accessible. */
	publicViews?: boolean;
};

/** Permissions related to re-sharing, discussions, private links and presets. Available at every accessType. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRoleSharePermissionsInput = {
	/** Allows re-sharing a view with other users. */
	share?: boolean;
	/** Allows taking part in view discussions and comments. */
	discussion?: boolean;
	/** Allows generating private links for a view. */
	privateLinks?: boolean;
	/** Allows viewing presets created by the workspace administrator. Required, together with createPreset, when designModify is enabled. */
	accessAdminPresets?: boolean;
	/** Allows creating personal filter and column presets. Required, together with accessAdminPresets, when designModify is enabled. */
	createPreset?: boolean;
};

/** Configuration that controls the users to be deactivated in the organization. */
export type ZohoAnalyticsUserGroupsDeactivateUsersConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsOrgUserEmailIdsInput;
	/** Custom domain name of the client portal in whose context the deactivation has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics organization context. */
	domainName?: string;
};

/** Configuration that controls the users to be removed from the workspace. */
export type ZohoAnalyticsUserGroupsDeleteWorkspaceUsersConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsWorkspaceUserEmailIdsInput;
	/** Custom domain name of the client portal in whose context the removal has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics domain context. */
	domainName?: string;
};

/** JSONArray holding the email addresses of the users on whom the action has to be performed. A minimum of 1 and a maximum of 1000 email addresses can be sent in a single request. The users must already be members of the workspace, within the domain context that the group belongs to. */
export type ZohoAnalyticsUserGroupsGroupMemberEmailIdsInput = Array<string>;

/** Configuration that controls the users to be added to the group. */
export type ZohoAnalyticsUserGroupsGroupMembersConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsGroupMemberEmailIdsInput;
	/** Controls whether an invitation email has to be sent to the newly added members informing them of their group access. Members who were already part of the group receive no email. */
	inviteMail?: true | false;
	/** Custom subject line for the invitation email. Applicable only when `inviteMail` is set to true. It can hold a maximum of 500 characters. When this is not provided, a system generated subject is used. */
	mailSubject?: string;
	/** Custom message body for the invitation email. Basic HTML is supported. Applicable only when `inviteMail` is set to true. It can hold a maximum of 5000 characters. When this is not provided, a system generated message is used. */
	mailMessage?: string;
};

/** Configuration that controls the members to be removed from the group. */
export type ZohoAnalyticsUserGroupsGroupMembersRemovalConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsGroupMemberEmailIdsInput;
	/** Controls whether a notification email has to be sent to each removed member informing them that their group access has been revoked. */
	notifyUser?: true | false;
};

/** JSONArray holding the email addresses of the users on whom the action has to be performed. A maximum of 1000 email addresses can be sent in a single request. */
export type ZohoAnalyticsUserGroupsOrgUserEmailIdsInput = Array<string>;

/** Configuration that controls the users to be removed from the organization. */
export type ZohoAnalyticsUserGroupsRemoveUsersConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsOrgUserEmailIdsInput;
	/** Custom domain name of the client portal in whose context the removal has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics organization context. */
	domainName?: string;
};

/** Configuration that controls the users whose Workspace Admin role has to be revoked. */
export type ZohoAnalyticsUserGroupsRemoveWorkspaceAdminConfigInput = {
	emailIds: ZohoAnalyticsUserGroupsWorkspaceUserEmailIdsInput;
	/** Custom domain name of the client portal in whose context the demotion has to be performed. When this is not provided, the action is performed in the standard Zoho Analytics domain context. */
	domainName?: string;
	/** Controls whether a notification email has to be sent to each removed Workspace Admin informing them that their Workspace Admin access has been revoked. */
	notifyMail?: true | false;
};

/** Configuration that controls the new name and description of the group. Both values are replaced atomically. */
export type ZohoAnalyticsUserGroupsRenameGroupConfigInput = {
	/** New display name for the group. It must be unique within the workspace, and cannot be empty or blank. */
	groupName: string;
	/** Description of the group. It can hold a maximum of 200 characters. When this is not provided, the existing description of the group is overwritten with an empty string - the previous value is not preserved. */
	groupDesc?: string;
};

/** Configuration that carries the changes to apply to an existing custom role. At least one of roleName or accessType must be present (otherwise error 7581), and accessType and permissions must always be sent together (otherwise error 7580). This leaves exactly three valid shapes: roleName alone,… */
export type ZohoAnalyticsUserGroupsUpdateCustomRoleConfigInput = {
	/** New display name of the role. 1 to 30 characters made of letters, digits, spaces, underscore and hyphen only, and unique across the organization - a clash fails with error 7553. Omit to keep the current name. Sending roleName alone renames the role and leaves accessType and permissions untouched. */
	roleName?: string;
	/** New access level of the role. Must be sent together with permissions, otherwise error 7580. Resend the current level if only the permissions change. Lowering the level requires every permission above the new ceiling to be absent or false in the same payload. */
	accessType?:
		| 'ALL_DASHBOARDS'
		| 'ALL_REPORTS_AND_DASHBOARDS'
		| 'ALL_DATA_REPORTS_AND_DASHBOARDS';
	permissions?: ZohoAnalyticsUserGroupsCustomRolePermissionsInput;
};

/** JSONArray holding the email addresses of the users on whom the action has to be performed. A maximum of 1000 email addresses can be sent in a single request. */
export type ZohoAnalyticsUserGroupsWorkspaceUserEmailIdsInput = Array<string>;

/** Configuration that names the views the tag is attached to. */
export type ZohoAnalyticsViewsManagementAddTagToViewsConfigInput = {
	viewIds: ZohoAnalyticsViewsManagementTagViewIdsInput;
};

/** Configuration that names the existing tags to attach to the view. */
export type ZohoAnalyticsViewsManagementAddTagsToViewConfigInput = {
	tagIds: ZohoAnalyticsViewsManagementTagIdsInput;
};

/** Configuration that controls whether auto analysis may re-run on a table that has already been analysed. */
export type ZohoAnalyticsViewsManagementAutoAnalyseViewConfigInput = {
	/** Controls whether auto analysis may run again on a table that has already been analysed. When true, the views generated by the previous run are discarded and a fresh set is created from the current data and schema, which is what to send after adding columns or importing significantly different… */
	analyseAgain?: true | false;
};

/** JSONArray holding the IDs of the views to be copied. Every ID must belong to the source workspace given in the URL; an ID that does not fails with error 7319, and an ID that does not exist fails with error 7104. */
export type ZohoAnalyticsViewsManagementCopyViewIdsInput = Array<string>;

/** Configuration that controls which views are copied and where they are copied to. */
export type ZohoAnalyticsViewsManagementCopyViewsConfigInput = {
	viewIds: ZohoAnalyticsViewsManagementCopyViewIdsInput;
	/** ID of the destination workspace into which the views are copied. It must belong to the organization that is finally resolved as the destination - the one in ZANALYTICS-DEST-ORGID when that header is sent, otherwise the one in ZANALYTICS-ORGID. */
	destWorkspaceId: string;
	/** Copy key of the source workspace, made up of alphanumeric characters and obtained from the source workspace settings. It is required whenever the resolved destination organization differs from the organization of the source workspace, on both the Account Admin and the Organization Admin route,… */
	workspaceKey?: string;
	/** Controls whether the views that depend on each listed view are resolved and copied as well. When true, the analysis views built on a table being copied are added to the operation automatically. When false, only the explicitly listed view IDs are copied, and a dependent view left out that… */
	copyWithDependentViews?: true | false;
	/** Controls how a failure on an individual view is handled. When true, a view that fails to copy - because of a name conflict, for example - is skipped and the remaining views continue, returning a partial result. When false, the whole operation is rolled back on the first failure. It takes effect… */
	continueOnFailure?: true | false;
	/** Controls whether the copied tables are marked as system tables in the destination workspace, a special internal classification. It is restricted to specific internal service integrations, and using true outside such a context fails with error 7301. External consumers should omit it or send false. */
	createAsSystemTable?: true | false;
	/** Reserved for future use. The attribute is accepted by the API but is not processed by the copy operation at present - table row data is not transferred across workspaces, only the schema and the view definitions. */
	copyWithData?: true | false;
};

/** Configuration that identifies the reference table to replicate views from and the folder the generated views are placed in. */
export type ZohoAnalyticsViewsManagementCreateSimilarViewsConfigInput = {
	/** ID of the reference table within the same workspace. Every analysis view built on this table is used as a template. If the reference table has no analysis views, the call succeeds and no view is created. */
	referenceViewId: string;
	/** ID of the folder within the workspace in which all the newly created similar views are placed. There is no default. A folder that does not exist in the workspace fails with error 7144. */
	folderId: string;
	/** Controls whether the custom formula columns defined on the reference table's views are copied and mapped onto the target table. When false, the formula column definitions are left out of the copied views. Set it to true only when the target table carries compatible column definitions, since a… */
	copyCustomFormula?: true | false;
	/** Controls whether the aggregate, or summary-level, formula columns defined on the reference table's views are copied onto the target table's views. When false, the aggregate formulas are left out. The same caution applies as for copyCustomFormula - set it to true only when the target table… */
	copyAggFormula?: true | false;
};

/** Configuration that defines the tag to be created. Both attributes are mandatory. */
export type ZohoAnalyticsViewsManagementCreateTagConfigInput = {
	/** Display name of the tag, 1 to 100 characters. Must be unique within the workspace, otherwise error 8174. The same name may exist in another workspace as an unrelated tag. */
	name: string;
	/** Hex colour of the tag in the form #RRGGBB or #RGB, case-insensitive. Colour keywords, rgb() notation, eight-digit values with an alpha channel and values without the leading # fail with error 8509. The colour is presentation only and need not be unique. */
	colorCode: string;
};

/** Configuration that controls how a view is permanently deleted from the trash. */
export type ZohoAnalyticsViewsManagementDeleteTrashViewConfigInput = {
	/** Controls whether the child dependent views of this view are permanently deleted along with it. When set to true, the view and every child dependent view of it that is also in the trash - dependent reports, formulas and relations - are permanently deleted together. When set to false, the delete… */
	withDependents?: true | false;
};

/** Configuration that controls how a view with dependents is deleted. */
export type ZohoAnalyticsViewsManagementDeleteViewConfigInput = {
	/** Controls whether the views that depend on this one are deleted along with it. When true, the target view and every view that depends on it - direct dependents and dependents of dependents - are deleted in the same operation, which covers the analysis views built on a table, the dashboards… */
	deleteDependentViews?: true | false;
};

/** Configuration that pages the list of views carrying the tag. When omitted, every view carrying the tag is returned. No total count or cursor is returned. */
export type ZohoAnalyticsViewsManagementGetTaggedViewsConfigInput = {
	/** Maximum number of views to return. When omitted, every view carrying the tag is returned. */
	limit?: number;
	/** Number of views to skip before collecting the result. Used together with limit to page through a large association list. */
	offset?: number;
};

/** Configuration that controls whether extended metadata is returned with the view details. */
export type ZohoAnalyticsViewsManagementGetViewDetailsConfigInput = {
	/** Controls whether extended metadata is returned alongside the base view attributes. When true, the additional fields depend on the view type - columns and rowCount for a table, columns, rowCount and involvedViews for a query table, tabs for a tabbed dashboard, and involvedViews for an analysis… */
	withInvolvedMetaInfo?: true | false;
};

/** Configuration that filters, pages and sorts the view list. */
export type ZohoAnalyticsViewsManagementGetViewListConfigInput = {
	viewTypes?: ZohoAnalyticsViewsManagementViewTypesInput;
	/** Filters the views by a case-insensitive partial match on the view name. Sending Sales, for example, returns every view whose name contains Sales. When omitted, no name filter is applied. */
	keyword?: string;
	/** Zero-based index of the first record to return, used together with noOfResult to page through a large workspace. When omitted, the result starts at index 0. */
	startIndex?: number;
	/** Maximum number of views to return. When omitted, every matching view is returned. */
	noOfResult?: number;
	/** The column the result is sorted by. A value outside the listed range fails with error 8119. */
	sortedColumn?: 0 | 1 | 2;
	/** The direction the result is sorted in. A value outside the listed range fails with error 8119. */
	sortedOrder?: 0 | 1;
	/** ZUID of a user, restricting the result to the views that user created or last modified. When omitted, the views of every user are returned. */
	criteriaZuid?: string;
};

/** Configuration that controls the appearance of the view in the generated URL and, optionally, the data filter applied to it. */
export type ZohoAnalyticsViewsManagementGetViewUrlConfigInput = {
	/** Visual theme applied to the view in the generated URL, appended to it as ZDB_THEME_NAME. The standard theme names are blue, bluedark, grey, green, violet, fire, tango and contrast. */
	theme?: string;
	/** Controls whether the view title is rendered in the shared page. When false, the title bar is hidden and the view content gains that vertical space. */
	includeTitle?: true | false;
	/** Controls whether the view description is shown below the title in the shared page. */
	includeDesc?: true | false;
	/** Controls whether the toolbar, which carries the export, share and other action buttons, is shown. When false, the page has a cleaner read-only appearance. */
	includeToolBar?: true | false;
	/** Controls whether a search box is shown above the data, letting the viewer run keyword searches within it. Applies to tables and tabular views only and is silently ignored for charts, pivot tables and dashboards. */
	includeSearchBox?: true | false;
	/** Controls whether a data type icon is shown next to each column name, so that the viewer can tell text, number and date columns apart at a glance. Applies to tables and tabular views only. */
	includeDatatypeSymbol?: true | false;
	/** Controls whether a column visibility toggle is shown, letting the viewer show or hide individual columns without edit access to the view. Applies to tables and tabular views only. */
	includeShowHideOption?: true | false;
	/** Placement of the chart legend in the generated URL. Applies to chart, or analysis, views only and is silently ignored for tables, pivot tables and dashboards. When omitted, the position saved in the view's own settings is used. */
	legendPosition?: 'top' | 'bottom' | 'left' | 'right' | 'hidden' | 'float';
	/** Zoho Analytics filter criteria applied to the data behind the URL, encoded and appended to it as CRITERIA. Whoever opens the link then sees only the rows that match. The criteria must reference columns that exist in the view. When omitted, all the data is shown. */
	criteria?: string;
	/** Controls whether the URL is generated on the custom client portal domain of the workspace rather than the standard Zoho Analytics domain. It fails with error 8062 when the workspace has no custom domain configured. Prefer domainName when the domain needs to be named explicitly. */
	withCustomDomain?: true | false;
	/** Custom domain to use in the generated URL, which takes precedence over withCustomDomain. The domain must be one configured for the workspace; a domain that does not exist fails with error 8060, and one that does not belong to the workspace or the calling user fails with error 8061. */
	domainName?: string;
};

/** Configuration that names the views the tag is detached from, or requests that the tag be detached from every view in the workspace. Exactly one of the two mechanisms applies - either send viewIds, or set dissociateAll to true. An empty or absent viewIds with dissociateAll off fails with error 8201. */
export type ZohoAnalyticsViewsManagementRemoveTagFromViewsConfigInput = {
	viewIds?: ZohoAnalyticsViewsManagementTagViewIdsInput;
	/** When true, the tag is detached from every view in the workspace and viewIds is ignored. The reach is workspace-wide, including views the caller may not otherwise interact with, and no count is returned. Required unless viewIds is sent. */
	dissociateAll?: true | false;
};

/** Configuration that names the tags to detach from the view, or requests that every tag be detached from it. Exactly one of the two mechanisms applies - either send tagIds, or set dissociateAll to true. An empty or absent tagIds with dissociateAll off fails with error 8202. */
export type ZohoAnalyticsViewsManagementRemoveTagsFromViewConfigInput = {
	tagIds?: ZohoAnalyticsViewsManagementTagIdsInput;
	/** When true, every tag is detached from this one view and tagIds is ignored. The reach is limited to the view in the request URI. Required unless tagIds is sent. */
	dissociateAll?: true | false;
};

/** Configuration that carries the new name, and optionally the new description, of the view. */
export type ZohoAnalyticsViewsManagementRenameViewConfigInput = {
	/** The new display name for the view. It must be non-empty, otherwise the request fails with error 7413, and unique within the workspace, otherwise it fails with error 7111. The name follows the standard view name validation rules for length and allowed characters. */
	viewName: string;
	/** The new description for the view. It is always overwritten - when this attribute is omitted the existing description is cleared to an empty string rather than preserved, so the current description must be passed explicitly to retain it. */
	viewDesc?: string;
};

/** Configuration that controls how a view is restored from the trash. */
export type ZohoAnalyticsViewsManagementRestoreTrashViewConfigInput = {
	/** Controls whether the parent objects the view depends on are restored along with it. When set to true, the view is restored together with the parent objects that are also in the trash and are required for it to function - the base table, its columns, formulas, relations and data connectors. When… */
	withDependents?: true | false;
};

/** Configuration that controls how an existing view is duplicated within the same workspace. */
export type ZohoAnalyticsViewsManagementSaveAsViewConfigInput = {
	/** The display name for the newly created view. It must be unique within the workspace; a name that is already in use fails with error 7111. The length follows the standard view name validation rules of the workspace. */
	viewName: string;
	/** A short description for the new view. When omitted, the new view is created with an empty description. */
	viewDesc?: string;
	/** Controls whether the row data of the source table is copied along with its structure. When true, the new table is a full copy including all existing rows. When false, only the schema is copied - columns, data types, lookup references and formula definitions - and the new table holds no rows.… */
	copyWithData?: true | false;
	/** Controls whether the lookup, or join, relationships defined on the source table are replicated on the copy. When true, the copied lookups point at the same referenced tables, so the new table joins the same relational model. When false, the lookup definitions are dropped and the new table is… */
	copyWithLookup?: true | false;
	/** Controls whether the data copy is processed asynchronously in the background. When true, the API returns the new viewId immediately while the rows continue to populate, which avoids a request timeout on a large table. When false, the call waits until the data copy is complete before returning.… */
	copyHugeData?: true | false;
	/** ID of the folder within the workspace in which the new view is placed. The folder must exist in the same workspace as the source view; otherwise the request fails with error 7144. When omitted, the new view is placed in the root-level unorganised area of the workspace. */
	folderId?: string;
};

/** JSONArray of tag identifiers, 1 to 1000 entries. Every tag must already exist in the workspace in the request URI, otherwise error 8184. Duplicate identifiers are collapsed. The serialized array is limited to 50,000 characters. */
export type ZohoAnalyticsViewsManagementTagIdsInput = Array<string>;

/** JSONArray of view identifiers, 1 to 1000 entries. Every view must belong to the workspace in the request URI, otherwise error 8184. Duplicate identifiers are collapsed. The serialized array is limited to 50,000 characters. */
export type ZohoAnalyticsViewsManagementTagViewIdsInput = Array<string>;

/** Configuration that carries the new name and/or colour of the tag. At least one of the two must be present, otherwise error 8182. The attribute that is omitted keeps its stored value. */
export type ZohoAnalyticsViewsManagementUpdateTagConfigInput = {
	/** New display name of the tag, 1 to 100 characters. Must be unique within the workspace, otherwise error 8174. Omit to keep the current name. */
	name?: string;
	/** Hex colour of the tag in the form #RRGGBB or #RGB, case-insensitive. Colour keywords, rgb() notation, eight-digit values with an alpha channel and values without the leading # fail with error 8509. The colour is presentation only and need not be unique. Omit to keep the current colour. */
	colorCode?: string;
};

/** JSONArray that restricts the result to the given view types. Each integer corresponds to the viewType string of the same name returned in the response. When the attribute is omitted, every view type accessible to the user is returned. */
export type ZohoAnalyticsViewsManagementViewTypesInput = Array<
	0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 9
>;

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsWorkspaceManagementBackupWorkspaceNowConfigInput = {
	/** What the backup contains. Up to 100 characters. See backupMode Values. A value outside the list is refused with 8251. */
	backupMode?: string;
};

/** JSONObject that holds the details of the hierarchy change to be applied to the folder. */
export type ZohoAnalyticsWorkspaceManagementChangeFolderHierarchyConfigInput = {
	/** Controls the direction of the hierarchy change. - **0** - Promotes the specified sub-folder to become a root level folder. The `parentFolderId` key should not be sent. - **1** - Nests the specified root level folder under the folder given in `parentFolderId`. The `parentFolderId` key is mandatory. */
	hierarchy: 0 | 1;
	/** The ID of the root level folder that has to become the parent. It is mandatory when hierarchy is set to 1, and should not be sent when hierarchy is set to 0. */
	parentFolderId?: number;
};

/** JSONObject that holds the position anchor for the folder to be reordered. */
export type ZohoAnalyticsWorkspaceManagementChangeFolderPositionConfigInput = {
	/** The ID of the folder immediately above which the specified folder has to be placed. It should be at the same hierarchy level as the folder being reordered. */
	referenceFolderId: number;
};

/** JSONObject that holds the details of the workspace copy to be created. */
export type ZohoAnalyticsWorkspaceManagementCopyWorkspaceConfigInput = {
	/** The name for the copied workspace. It should be unique within the destination organization and can hold a maximum of 50 characters. */
	newWorkspaceName: string;
	/** The description for the copied workspace. It can hold a maximum of 250 characters. The description of the source workspace is not carried over automatically. */
	newWorkspaceDesc?: string;
	/** The secret key of the source workspace, obtained using the Get Workspace Secret Key API. It is mandatory when the destination organization differs from the organization that owns the source workspace, and is not validated for copies within the same organization. */
	workspaceKey?: string;
	/** Controls whether the data rows in the tables have to be copied along with the workspace structure. - **true** - Copies the complete workspace, including all the table data. - **false** - Copies only the workspace structure, such as the table schema, views, formulas and dashboards. */
	copyWithData?: true | false;
	/** Controls whether the import source connections have to be retained in the copied workspace. - **true** - Retains the import source configurations, such as the cloud storage connections and the database connectors. - **false** - Copies the tables without any import source. The data has to be… */
	copyWithImportSource?: true | false;
};

/** JSONObject that holds the details of the folder to be created. */
export type ZohoAnalyticsWorkspaceManagementCreateFolderConfigInput = {
	/** The name for the new folder. It should be unique within the workspace and can hold a maximum of 200 characters. */
	folderName: string;
	/** The description of the folder. It can hold a maximum of 250 characters. */
	folderDesc?: string;
	/** The ID of an existing root level folder under which this folder has to be created. Pass -1 or omit this key to create the folder at the root level. */
	parentFolderId?: number;
	/** Controls whether the newly created folder has to be set as the default folder of the workspace. - **true** - Sets the new folder as the default folder. The folder that was the default until then loses that status. - **false** - Creates the folder without changing the current default folder. */
	makeDefaultFolder?: true | false;
};

/** JSONObject that holds the details of the workspace to be created. */
export type ZohoAnalyticsWorkspaceManagementCreateWorkspaceConfigInput = {
	/** The name for the new workspace. It should be unique within the organization and can hold a maximum of 50 characters. */
	workspaceName: string;
	/** The description of the workspace. It can hold a maximum of 250 characters. */
	workspaceDesc?: string;
};

/** JSONObject that controls whether the views present inside the folder have to be deleted along with the folder. */
export type ZohoAnalyticsWorkspaceManagementDeleteFolderConfigInput = {
	/** Controls the handling of the views present inside the folder. - **true** - Permanently deletes all the views present inside the folder, including the tables and their dependent reports and dashboards. - **false** - Deletes the folder alone and retains the views by moving them to the root level… */
	deleteDependentViews?: true | false;
};

/** JSONObject that holds the details of the template to be exported. */
export type ZohoAnalyticsWorkspaceManagementExportTemplateConfigInput = {
	viewIds: ZohoAnalyticsWorkspaceManagementTemplateViewIdsInput;
	/** The name for the exported template file, given without the file extension. When this key is omitted, the file name is generated from the workspace name. */
	fileName?: string;
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsWorkspaceManagementGetLinkedWorkspaceSyncDetailsConfigInput =
	{
		/** Restricts the response to these links, as numeric strings, 1-100 entries. Every ID must already be mapped to <workspace-id> (8248). */
		sandboxIds: Array<string>;
	};

/** JSONObject that controls the details returned for the workspace. */
export type ZohoAnalyticsWorkspaceManagementGetWorkspaceInfoConfigInput = {
	/** Controls whether the role details of the requesting user have to be included in the response. - **true** - Includes the userRoleInfo object, which holds the role name, the role ID and the custom role indicator of the requesting user. - **false** - Returns the workspace metadata alone. */
	withUserRoleInfo?: true | false;
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsWorkspaceManagementGetWorkspaceLinkingCompatibilityConfigInput =
	{
		/** Candidate client workspaces, grouped by the organisation that owns them. 1-100 entries. An absent or non-array clients is 8077. See clients Fields. */
		clients: Array<ZohoAnalyticsWorkspaceManagementLinkedWorkspaceClientsInput>;
	};

/** JSONObject that controls whether the workspace secret key has to be regenerated. */
export type ZohoAnalyticsWorkspaceManagementGetWorkspaceSecretKeyConfigInput = {
	/** Controls whether a new secret key has to be generated for the workspace. - **true** - Generates a new secret key, stores it as the workspace secret key and returns it. The previous key is permanently invalidated. - **false** - Returns the existing secret key without modifying it. */
	regenerateKey?: true | false;
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsWorkspaceManagementLinkWorkspacesConfigInput = {
	/** Client workspaces to link, grouped by the organisation that owns them. 1-100 entries. Identical in shape to the attribute of Get Workspace Linking Compatibility - see clients Fields. */
	clients: Array<Record<string, ZohoAnalyticsJsonValue>>;
};

/** Candidate client workspaces, grouped by the organisation that owns them. 1-100 entries. An absent or non-array clients is 8077. See clients Fields. */
export type ZohoAnalyticsWorkspaceManagementLinkedWorkspaceClientsInput = {
	/** Organisation that owns the listed workspaces, as a JSON number. The caller must administer it (7301). */
	orgId: number;
	/** Client workspace IDs to validate, as numeric strings, 1-100 entries. Every ID must belong to orgId (7387). Duplicates across organisation entries are de-duplicated before validation. */
	workspaceIds: Array<string>;
};

/** JSONArray that holds the IDs of the views to be moved into the destination folder. It can hold a maximum of 1000 view IDs. */
export type ZohoAnalyticsWorkspaceManagementMoveViewIdsInput = Array<number>;

/** JSONObject that holds the destination folder and the views to be moved into it. */
export type ZohoAnalyticsWorkspaceManagementMoveViewsToFolderConfigInput = {
	/** The ID of the destination folder. It can be a root level folder or a sub-folder. */
	folderId: number;
	viewIds: ZohoAnalyticsWorkspaceManagementMoveViewIdsInput;
};

/** JSONObject that holds the new name and description of the folder. */
export type ZohoAnalyticsWorkspaceManagementRenameFolderConfigInput = {
	/** The new name for the folder. It should be unique within the workspace and can hold a maximum of 200 characters. */
	folderName: string;
	/** The new description for the folder. It can hold a maximum of 250 characters. When this key is omitted, the existing description is reset to an empty string. */
	folderDesc?: string;
};

/** JSONObject that holds the new name and description of the workspace. */
export type ZohoAnalyticsWorkspaceManagementRenameWorkspaceConfigInput = {
	/** The new name for the workspace. It should be unique within the organization and can hold a maximum of 50 characters. */
	workspaceName: string;
	/** The new description for the workspace. It can hold a maximum of 250 characters. When this key is omitted, the existing description is reset to an empty string. */
	workspaceDesc?: string;
};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsWorkspaceManagementRestoreWorkspaceFromBackupConfigInput =
	{
		/** Must be true. Any other value, or omitting it, refuses the request with 8249 and queues nothing. */
		confirmRestore: boolean;
		/** What to restore. Up to 100 characters. See restoreMode Values. STRUCTURE_AND_DATA on a STRUCTURE backup is refused with 8254. */
		restoreMode?: string;
	};

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsWorkspaceManagementSyncLinkedWorkspacesConfigInput = {
	/** ALL syncs every linked sandbox of this master; SELECTED requires clients. Case-sensitive - must be upper case (8119 otherwise). See scope Values and The scope Attribute. */
	scope: string;
	/** Per-sandbox sync instructions, 1-100 entries. Mandatory when scope is SELECTED, and must be omitted when scope is ALL - either mistake is 8250. See clients Sync Fields. */
	clients?: Array<Record<string, ZohoAnalyticsJsonValue>>;
};

/** JSONArray that holds the IDs of the views to be included in the template. It should hold a minimum of one view ID and a maximum of 1000 view IDs. */
export type ZohoAnalyticsWorkspaceManagementTemplateViewIdsInput =
	Array<number>;

/** JSONObject that holds the configuration for this request. */
export type ZohoAnalyticsWorkspaceManagementUnlinkWorkspacesConfigInput = {
	/** ALL unlinks every client of this master; SELECTED unlinks the listed sandboxIds. Case-sensitive - must be upper case (8119 otherwise). See scope Values. */
	scope: string;
	/** Links to remove, as numeric strings, 1-100 entries. Mandatory when scope is SELECTED, and must be omitted or empty when scope is ALL - either mistake is 8249. Every ID must already be mapped to <workspace-id> (8248). */
	sandboxIds?: Array<string>;
};

/** Response returned on successful creation of the aggregate formula. */
export type ZohoAnalyticsDataModelingSchemaAddAggregateFormulaResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaAddAggregateFormulaResponseData | null;
};

/** JSONObject that holds the identity of the newly created aggregate formula. */
export type ZohoAnalyticsDataModelingSchemaAddAggregateFormulaResponseData = {
	/** Unique ID assigned to the new aggregate formula. */
	formulaId?: string | null;
	/** Display name of the aggregate formula, echoing the value sent in the request. */
	formulaName?: string | null;
};

/** Response returned on successful column addition. The `data` key is returned only when a single column is added. */
export type ZohoAnalyticsDataModelingSchemaAddColumnResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaAddColumnResponseData | null;
};

/** JSONObject that holds the identifier of the newly added column. Returned only in single-column mode. */
export type ZohoAnalyticsDataModelingSchemaAddColumnResponseData = {
	/** Column ID of the newly added column. */
	columnId?: string | null;
};

/** Response returned on successful creation of the formula column. */
export type ZohoAnalyticsDataModelingSchemaAddFormulaColumnResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaAddFormulaColumnResponseData | null;
};

/** JSONObject that holds the identity of the newly created formula column. */
export type ZohoAnalyticsDataModelingSchemaAddFormulaColumnResponseData = {
	/** Unique column ID assigned to the new formula column. */
	formulaId?: string | null;
	/** Display name of the formula column, echoing the value sent in the request. */
	formulaName?: string | null;
};

/** JSONObject that identifies a dependent dashboard. */
export type ZohoAnalyticsDataModelingSchemaAggregateFormulaChildDashboard = {
	/** ID of the dashboard. */
	viewId?: string | null;
	/** Display name of the dashboard. */
	viewName?: string | null;
	/** Human-readable type of the dashboard. */
	viewType?: string | null;
	/** Numeric type ID of the view. */
	viewTypeId?: number | null;
	tabIds?: ZohoAnalyticsDataModelingSchemaDashboardTabIds | null;
};

/** JSONArray of the dashboards, including tabbed dashboards, that hold a widget referring to this aggregate formula. Returned as an empty array when there are none. */
export type ZohoAnalyticsDataModelingSchemaAggregateFormulaChildDashboards =
	Array<ZohoAnalyticsDataModelingSchemaAggregateFormulaChildDashboard>;

/** JSONArray of the reports, charts and pivot tables that use this aggregate formula. Returned as an empty array when there are none. */
export type ZohoAnalyticsDataModelingSchemaAggregateFormulaChildViews =
	Array<ZohoAnalyticsDataModelingSchemaAggregateFormulaView>;

/** JSONObject that groups the dependents of the aggregate formula by their kind, together with its source tables. */
export type ZohoAnalyticsDataModelingSchemaAggregateFormulaDependents = {
	childViews?: ZohoAnalyticsDataModelingSchemaAggregateFormulaChildViews | null;
	parentTables?: ZohoAnalyticsDataModelingSchemaAggregateFormulaParentTables | null;
	aggregateFormulas?: ZohoAnalyticsDataModelingSchemaAggregateFormulaRefs | null;
	childDashboards?: ZohoAnalyticsDataModelingSchemaAggregateFormulaChildDashboards | null;
};

/** JSONArray of the base tables that this aggregate formula is computed from. This describes the lineage of the formula rather than its dependents, and usually holds the single owning table, with additional linked tables for a cross-table aggregate. */
export type ZohoAnalyticsDataModelingSchemaAggregateFormulaParentTables =
	Array<ZohoAnalyticsDataModelingSchemaAggregateFormulaView>;

/** JSONObject that identifies a dependent aggregate formula. */
export type ZohoAnalyticsDataModelingSchemaAggregateFormulaRef = {
	/** ID of the dependent aggregate formula. */
	formulaId?: string | null;
	/** Display name of the dependent aggregate formula. */
	formulaName?: string | null;
};

/** JSONArray of the other aggregate formulas that refer to this one in their own expression. Returned as an empty array when there are none. */
export type ZohoAnalyticsDataModelingSchemaAggregateFormulaRefs =
	Array<ZohoAnalyticsDataModelingSchemaAggregateFormulaRef>;

/** JSONObject that holds the computed value of the aggregate formula. */
export type ZohoAnalyticsDataModelingSchemaAggregateFormulaValue = {
	/** ID of the aggregate formula that was evaluated. */
	formulaId?: string | null;
	/** Display name of the aggregate formula. */
	formulaName?: string | null;
	/** Result of the expression, evaluated live against the current data. It is always serialized as a string, whatever the result data type, so that precision is preserved - parse it into a number when further calculation is needed. */
	formulaValue?: string | null;
};

/** JSONObject that identifies a view related to the aggregate formula. */
export type ZohoAnalyticsDataModelingSchemaAggregateFormulaView = {
	/** ID of the view. */
	viewId?: string | null;
	/** Display name of the view. */
	viewName?: string | null;
	/** Human-readable type of the view. */
	viewType?: string | null;
	/** Numeric type ID of the view. */
	viewTypeId?: number | null;
};

/** JSONObject that groups the dependents of the column by their kind. */
export type ZohoAnalyticsDataModelingSchemaColumnDependents = {
	views?: ZohoAnalyticsDataModelingSchemaDependentViews | null;
	customFormulas?: ZohoAnalyticsDataModelingSchemaDependentCustomFormulas | null;
	aggregateFormulas?: ZohoAnalyticsDataModelingSchemaDependentAggregateFormulas | null;
};

/** Response returned on successful creation of the query table. */
export type ZohoAnalyticsDataModelingSchemaCreateQueryTableResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaCreateQueryTableResponseData | null;
};

/** JSONObject that holds the identifier of the newly created query table. */
export type ZohoAnalyticsDataModelingSchemaCreateQueryTableResponseData = {
	/** View ID of the newly created query table. */
	viewId?: string | null;
};

/** Response returned on successful table creation. */
export type ZohoAnalyticsDataModelingSchemaCreateTableResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaCreateTableResponseData | null;
};

/** JSONObject that holds the identifier of the newly created table. */
export type ZohoAnalyticsDataModelingSchemaCreateTableResponseData = {
	/** View ID of the newly created table. */
	viewId?: string | null;
};

/** Response returned on successful creation of the variable. */
export type ZohoAnalyticsDataModelingSchemaCreateVariableResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaCreateVariableResponseData | null;
};

/** JSONObject that holds the identifier of the newly created variable. */
export type ZohoAnalyticsDataModelingSchemaCreateVariableResponseData = {
	/** Unique ID assigned to the new variable. Send this value as variable-id in the Edit Variable, Delete Variable and Get Variable Details APIs. */
	variableId?: string | null;
};

/** JSONObject that holds the identity of a custom formula column. */
export type ZohoAnalyticsDataModelingSchemaCustomFormula = {
	/** Unique column ID of the formula column. Send this value as formula-id in the Edit Custom Formula and Delete Custom Formula APIs. */
	formulaId?: string | null;
	/** Display name of the formula column. */
	formulaName?: string | null;
};

/** JSONObject that holds the list of custom formula columns. */
export type ZohoAnalyticsDataModelingSchemaCustomFormulaData = {
	customFormulas?: ZohoAnalyticsDataModelingSchemaCustomFormulaList | null;
};

/** JSONArray of the custom formula columns defined on this view. Returned as an empty array when there are none. Regular, non-computed columns of the view are not listed here. */
export type ZohoAnalyticsDataModelingSchemaCustomFormulaList =
	Array<ZohoAnalyticsDataModelingSchemaCustomFormula>;

/** JSONArray of the IDs of the individual dashboard tabs that use the formula. Returned only when the view type is a tabbed dashboard container. */
export type ZohoAnalyticsDataModelingSchemaDashboardTabIds = Array<string>;

/** JSONObject that holds the workspace-wide fallback definition, applied to any user who is not covered by a `userSpecificData` entry. It is mandatory for a List or a Range variable and is ignored for an All Values variable. The fields that apply depend on `variableType`: `values` and… */
export type ZohoAnalyticsDataModelingSchemaDefaultVariableData = {
	values?: ZohoAnalyticsDataModelingSchemaVariableValues | null;
	/** Lower bound of the range, for a Range variable. Sent as a string even for numeric data types, so that precision is preserved. */
	minValue?: string | null;
	/** Upper bound of the range, for a Range variable. Must be greater than `minValue`. */
	maxValue?: string | null;
	/** Increment between the selectable values of a Range variable. It must be non-zero, must not exceed the span of the range, and must divide that span evenly. */
	stepSize?: string | null;
	/** Value used when the variable is resolved without further input. For a List variable it must be one of the entries of `values`, and for a Range variable it must fall between `minValue` and `maxValue`. */
	defaultValue?: string | null;
};

/** JSONObject that holds the details of a dependent aggregate formula. */
export type ZohoAnalyticsDataModelingSchemaDependentAggregateFormula = {
	/** Unique ID of the aggregate formula. */
	formulaId?: string | null;
	/** Display name of the aggregate formula. */
	formulaName?: string | null;
	/** Display name of the view in which the aggregate formula is defined. */
	parentViewName?: string | null;
	/** ID of the view in which the aggregate formula is defined. */
	parentViewId?: string | null;
};

/** JSONArray of aggregate formulas that use this column. Returned as an empty array when there are none. */
export type ZohoAnalyticsDataModelingSchemaDependentAggregateFormulas =
	Array<ZohoAnalyticsDataModelingSchemaDependentAggregateFormula>;

/** JSONObject that holds the details of a dependent formula column. */
export type ZohoAnalyticsDataModelingSchemaDependentCustomFormula = {
	/** Column ID of the formula column. */
	columnId?: string | null;
	/** Display name of the formula column. */
	columnName?: string | null;
};

/** JSONArray of formula columns in the same table whose expression uses this column. Returned as an empty array when there are none. */
export type ZohoAnalyticsDataModelingSchemaDependentCustomFormulas =
	Array<ZohoAnalyticsDataModelingSchemaDependentCustomFormula>;

/** JSONObject that holds the details of a dependent view. */
export type ZohoAnalyticsDataModelingSchemaDependentView = {
	/** Unique ID of the dependent view. */
	viewId?: string | null;
	/** Display name of the dependent view. */
	viewName?: string | null;
	/** Numeric type ID of the dependent view. */
	viewTypeId?: number | null;
	/** Type label of the dependent view. */
	reportType?: string | null;
};

/** JSONArray of views such as reports, charts, pivot tables and query tables that use this column. Returned as an empty array when there are none. */
export type ZohoAnalyticsDataModelingSchemaDependentViews =
	Array<ZohoAnalyticsDataModelingSchemaDependentView>;

/** Response that holds everything depending on the aggregate formula, together with the tables it is built from. */
export type ZohoAnalyticsDataModelingSchemaGetAggregateFormulaDependentsResponse =
	{
		/** Status of the request. */
		status?: string | null;
		/** Summary of the action performed. */
		summary?: string | null;
		data?: ZohoAnalyticsDataModelingSchemaAggregateFormulaDependents | null;
	};

/** Response that holds the aggregate formulas owned by the view. */
export type ZohoAnalyticsDataModelingSchemaGetAggregateFormulaListResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaViewAggregateFormulaData | null;
};

/** Response that holds the live computed value of the aggregate formula. */
export type ZohoAnalyticsDataModelingSchemaGetAggregateFormulaValueResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaAggregateFormulaValue | null;
};

/** Response that holds every aggregate formula in the workspace, regardless of which view owns it. */
export type ZohoAnalyticsDataModelingSchemaGetAggregateFormulasInWorkspaceResponse =
	{
		/** Status of the request. */
		status?: string | null;
		/** Summary of the action performed. */
		summary?: string | null;
		data?: ZohoAnalyticsDataModelingSchemaWorkspaceAggregateFormulaData | null;
	};

/** Response that holds every object which depends on the specified column. */
export type ZohoAnalyticsDataModelingSchemaGetColumnDependentsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaColumnDependents | null;
};

/** Response that holds the custom formula columns defined on the view. */
export type ZohoAnalyticsDataModelingSchemaGetCustomFormulaListResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaCustomFormulaData | null;
};

/** Response that holds the full metadata of the query table. */
export type ZohoAnalyticsDataModelingSchemaGetQueryTableDetailsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaQueryTableDetails | null;
};

/** Response that holds the list of query tables in the workspace. */
export type ZohoAnalyticsDataModelingSchemaGetQueryTablesResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaQueryTables | null;
};

/** Response that holds the column schema of the specified table. */
export type ZohoAnalyticsDataModelingSchemaGetTableMetadataResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaTableMetadata | null;
};

/** Response that holds the full definition of the variable. */
export type ZohoAnalyticsDataModelingSchemaGetVariableDetailsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaVariableDetails | null;
};

/** Response that holds the summary list of the variables defined in the workspace. */
export type ZohoAnalyticsDataModelingSchemaGetVariablesResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDataModelingSchemaVariableListData | null;
};

/** JSONObject that holds the details of a source view referred to by the SQL statement. */
export type ZohoAnalyticsDataModelingSchemaInvolvedView = {
	/** ID of the source view. */
	viewId?: string | null;
	/** Display name of the source view. */
	viewName?: string | null;
	/** Type of the source view. */
	viewType?: string | null;
};

/** JSONArray of the source tables and views that the SQL statement refers to. Only the direct sources are listed - when a query table is built on another query table, the nested query table appears here but its own upstream sources are not expanded. */
export type ZohoAnalyticsDataModelingSchemaInvolvedViews =
	Array<ZohoAnalyticsDataModelingSchemaInvolvedView>;

/** JSONObject that holds the SQL definition, the source views and the derived column schema of the query table. */
export type ZohoAnalyticsDataModelingSchemaQueryTableDetails = {
	/** Unique ID of the query table. */
	viewId?: string | null;
	/** Display name of the query table. */
	viewName?: string | null;
	/** Description of the query table. Empty when no description is set. */
	viewDesc?: string | null;
	/** SQL statement that currently defines this query table. The formatting, including line breaks and whitespace, is preserved exactly as it was submitted in the most recent create or edit call. */
	sqlQuery?: string | null;
	/** ID of the workspace that holds this query table. */
	workspaceId?: string | null;
	/** ID of the organisation. This is the organisation ID and not the workspace ID. */
	orgId?: string | null;
	/** Time at which the query table was created, in epoch milliseconds. */
	createdTime?: string | null;
	/** Email address of the user who created the query table. */
	createdBy?: string | null;
	/** Display name of the user who created the query table. */
	createdByName?: string | null;
	/** Zoho User ID of the user who created the query table. */
	createdByZuId?: string | null;
	/** Time of the last change to the SQL statement or the schema, in epoch milliseconds. */
	lastDesignModifiedTime?: string | null;
	/** Email address of the user who last changed the SQL statement or the schema. */
	lastDesignModifiedBy?: string | null;
	/** Display name of the user who last changed the SQL statement or the schema. */
	lastDesignModifiedByName?: string | null;
	/** Zoho User ID of the user who last changed the SQL statement or the schema. */
	lastDesignModifiedByZuId?: string | null;
	involvedViews?: ZohoAnalyticsDataModelingSchemaInvolvedViews | null;
	columns?: ZohoAnalyticsDataModelingSchemaTableColumnMetadataList | null;
};

/** JSONArray of the query tables that match the filter, pagination and sort configuration sent in the request. */
export type ZohoAnalyticsDataModelingSchemaQueryTableList =
	Array<ZohoAnalyticsDataModelingSchemaQueryTableSummary>;

/** JSONObject that holds the listing details of a single query table. */
export type ZohoAnalyticsDataModelingSchemaQueryTableSummary = {
	/** Unique ID of the query table. Send this value as querytable-id in the Edit Query Table and Get Query Table Details APIs. */
	viewId?: string | null;
	/** Display name of the query table. */
	viewName?: string | null;
	/** Description of the query table. Empty when no description is set. */
	viewDesc?: string | null;
	/** Type of the view. Always returned as QueryTable for the entries of this list. */
	viewType?: string | null;
	/** Always returned as an empty string, because the concept of a parent view does not apply to query tables. */
	parentViewId?: string | null;
	/** ID of the folder that holds this query table. */
	folderId?: string | null;
	/** Time at which the query table was created, in epoch milliseconds. */
	createdTime?: string | null;
	/** Email address of the user who created the query table. */
	createdBy?: string | null;
	/** Time of the last design modification, in epoch milliseconds. */
	lastModifiedTime?: string | null;
	/** Email address of the user who last modified the query table. */
	lastModifiedBy?: string | null;
	/** Indicates whether the calling user has marked this query table as a favourite. */
	isFavorite?: boolean | null;
	/** Email address of the user who shared this query table with the caller. Empty when the caller owns it. */
	sharedBy?: string | null;
	/** ID of the workspace that holds this query table. */
	workspaceId?: string | null;
	/** ID of the organisation. This is the organisation ID and not the workspace ID. */
	orgId?: string | null;
};

/** JSONObject that holds the list of query tables. */
export type ZohoAnalyticsDataModelingSchemaQueryTables = {
	queryTables?: ZohoAnalyticsDataModelingSchemaQueryTableList | null;
};

/** JSONObject that holds the attributes of a single column. */
export type ZohoAnalyticsDataModelingSchemaTableColumnMetadata = {
	/** Unique ID of the column. Returned as a quoted string. */
	columnId?: string | null;
	/** Display name of the column. */
	columnName?: string | null;
	/** Internal data type code of the column. This is the value used when creating or modifying columns through the API. */
	dataType?: string | null;
	/** Numeric ID of the data type. */
	dataTypeId?: number | null;
	/** Human-readable name of the data type. */
	dataTypeName?: string | null;
	/** Position of the column within the table. Columns are returned in ascending order of this value. */
	columnIndex?: number | null;
	/** Description of the column. Empty when no description is set. */
	columnDesc?: string | null;
	/** Maximum storage size configured for the column. For text columns this is a character limit; for numeric columns it reflects the internal precision. */
	columnMaxSize?: number | null;
	/** Indicates whether the column accepts empty values. */
	isNullable?: boolean | null;
	/** Default value configured for the column. Empty when no default is set. */
	defaultValue?: string | null;
	/** For a lookup column, the display name of the referenced parent table. Empty for columns that are not lookup columns. */
	pkTableName?: string | null;
	/** For a lookup column, the name of the referenced column in the parent table. Empty for columns that are not lookup columns. */
	pkColumnName?: string | null;
	/** For a formula column, the formula expression as a display string. Empty for columns that are not formula columns. */
	formulaDisplayName?: string | null;
	/** Indicates whether the column is currently hidden in the table. */
	isHidden?: boolean | null;
	/** Sort direction currently applied to the column. */
	sortedOrder?: number | null;
	/** Priority of this column when several columns take part in the sort order. Returned as -1 when the column is not part of any sort order. */
	sortedIndex?: number | null;
	/** Date or date-time format string. Returned only for `DATE` and `DATE_AS_DATE` columns. */
	dateFormat?: string | null;
	/** Duration format string. Returned only for `DURATION` columns. */
	durationFormat?: string | null;
	/** Time format string. Returned only for `TIME` columns. */
	timeFormat?: string | null;
	/** Currency locale format string. Returned only for `CURRENCY` columns. */
	currencyFormat?: string | null;
	/** Thousands separator character. Returned for the numeric column types `CURRENCY`, `NUMBER`, `DECIMAL_NUMBER` and `PERCENT`. */
	thousandSeparator?: string | null;
	/** Decimal separator character. Returned for numeric column types. */
	decimalSeparator?: string | null;
	/** Number of decimal places configured for the column. Returned for numeric column types. */
	decimalPlaces?: number | null;
};

/** JSONArray of column definitions, ordered by ascending column index. Only the columns that the calling user has access to are returned. */
export type ZohoAnalyticsDataModelingSchemaTableColumnMetadataList =
	Array<ZohoAnalyticsDataModelingSchemaTableColumnMetadata>;

/** JSONObject that holds the metadata of the table. */
export type ZohoAnalyticsDataModelingSchemaTableMetadata = {
	columns?: ZohoAnalyticsDataModelingSchemaTableColumnMetadataList | null;
};

/** JSONObject that overrides the values, range and default of the variable for a specific set of users. The value fields follow the same rules as `defaultData`, and `defaultValue` is optional here. */
export type ZohoAnalyticsDataModelingSchemaUserSpecificVariableData = {
	values?: ZohoAnalyticsDataModelingSchemaVariableValues | null;
	/** Lower bound of the range for these users, for a Range variable. */
	minValue?: string | null;
	/** Upper bound of the range for these users, for a Range variable. */
	maxValue?: string | null;
	/** Increment between the selectable values for these users, for a Range variable. */
	stepSize?: string | null;
	/** Default value applied for these users. It does not apply to an All Values variable. */
	defaultValue?: string | null;
	emailIds?: ZohoAnalyticsDataModelingSchemaVariableEmailIds | null;
	/** Portal domain whose user base this entry applies to. It is relevant only for a White Label or Client Portal workspace that serves several custom domains, and should be omitted for a standard workspace. */
	domainName?: string | null;
};

/** JSONArray of per-user override entries. Any user whose email address is not listed in one of these entries resolves the variable through `defaultData`. */
export type ZohoAnalyticsDataModelingSchemaUserSpecificVariableDataList =
	Array<ZohoAnalyticsDataModelingSchemaUserSpecificVariableData>;

/** JSONObject that holds the full definition of the variable, including its values or range, every per-user override and its display format. */
export type ZohoAnalyticsDataModelingSchemaVariableDetails = {
	/** Display name of the variable. */
	variableName?: string | null;
	/** How the variable resolves a value. It is returned as a native integer by this API, whereas the Get Variables API returns the same information as a quoted string. */
	variableType?: number | null;
	/** Data type of the values of the variable. It is returned as a native integer by this API, whereas the Get Variables API returns it as a quoted string. */
	variableDataType?: number | null;
	userSpecificData?: ZohoAnalyticsDataModelingSchemaUserSpecificVariableDataList | null;
	defaultData?: ZohoAnalyticsDataModelingSchemaDefaultVariableData | null;
	format?: ZohoAnalyticsDataModelingSchemaVariableFormat | null;
};

/** JSONArray of the email addresses of the users that this override applies to. It cannot be empty, and an address may appear in only one override entry per variable. */
export type ZohoAnalyticsDataModelingSchemaVariableEmailIds = Array<string>;

/** JSONObject that holds the display formatting of the value of the variable. The keys that apply depend on `variableDataType` - the currency keys apply only to a Currency variable and `showPercent` only to a Percentage variable. */
export type ZohoAnalyticsDataModelingSchemaVariableFormat = {
	/** Alignment used when the value is displayed. */
	alignment?: string | null;
	/** Number of decimal places to display, for the numeric data types. Send -1 for automatic precision. */
	decimalPlaces?: number | null;
	/** Controls whether the number is formatted according to the locale settings of the viewing user rather than a fixed format. */
	userLocale?: boolean | null;
	/** Selector for the thousands grouping symbol, for the numeric data types. The codes depend on the locale of the workspace, and 0 is the default. */
	thousandSeparator?: number | null;
	/** Selector for the decimal point symbol, for the numeric data types. The codes depend on the locale of the workspace, and 0 is the default full stop. */
	decimalSeparator?: number | null;
	/** Custom unit label appended to the value, for the numeric data types. Returned as None when no unit is set. */
	units?: string | null;
	/** Selector for the numbering system used when the value is displayed, such as the standard or the Indian numbering system. */
	numberingType?: number | null;
	/** Locale-formatted currency symbol, for a Currency variable. */
	currencySymbol?: string | null;
	/** Controls whether a negative currency value is shown with a minus sign rather than in parentheses, for a Currency variable. */
	showNegativeSign?: boolean | null;
	/** Controls whether the percent symbol is appended to the displayed value, for a Percentage variable. */
	showPercent?: boolean | null;
	/** Reserved key inherited from the shared formatting template. It has no effect on a variable, because no date data type is supported. */
	dateFormat?: string | null;
};

/** JSONArray of the variables defined in the workspace. Returned as an empty array when there are none. The values, the range and the format of a variable are not included here - use the Get Variable Details API for the full definition. */
export type ZohoAnalyticsDataModelingSchemaVariableList =
	Array<ZohoAnalyticsDataModelingSchemaVariableSummary>;

/** JSONObject that holds the list of variables. */
export type ZohoAnalyticsDataModelingSchemaVariableListData = {
	variables?: ZohoAnalyticsDataModelingSchemaVariableList | null;
};

/** JSONObject that holds the summary details of a variable. */
export type ZohoAnalyticsDataModelingSchemaVariableSummary = {
	/** Display name of the variable. */
	variableName?: string | null;
	/** Unique ID of the variable. Send this value as variable-id in the Edit Variable, Delete Variable and Get Variable Details APIs. */
	variableId?: string | null;
	/** How the variable resolves a value. It is returned as a quoted string by this API, whereas the Get Variable Details API returns the same information as a native integer. */
	variableType?: string | null;
	/** Data type of the values of the variable. It is returned as a quoted string by this API, whereas the Get Variable Details API returns it as a native integer. */
	variableDataType?: string | null;
};

/** JSONArray of the allowed values, for a List variable. The entries are sent as strings even for numeric data types, so that precision is preserved. */
export type ZohoAnalyticsDataModelingSchemaVariableValues = Array<string>;

/** JSONObject that holds the details of an aggregate formula owned by the view. */
export type ZohoAnalyticsDataModelingSchemaViewAggregateFormula = {
	/** Unique ID of the aggregate formula. Send this value as formula-id in the view-scoped Edit and Delete APIs and in the workspace-scoped Get Dependents and Get Value APIs. */
	formulaId?: string | null;
	/** Display name of the aggregate formula. */
	formulaName?: string | null;
	/** Aggregate expression of the formula. Returned as an empty string when the calling user does not have edit permission on this formula. */
	expression?: string | null;
	/** Description of the aggregate formula. Empty when no description is set. */
	description?: string | null;
	/** Internal numeric code for the result data type of the formula. It is inferred from the aggregate function and the source columns and cannot be set explicitly. */
	subtypeId?: number | null;
	/** Display-form internal code for the result data type. The workspace-scoped Get Unified Metrics in Workspace API returns the same information under the key `subtype` instead. */
	subtypeName?: string | null;
};

/** JSONObject that holds the list of aggregate formulas owned by the view. */
export type ZohoAnalyticsDataModelingSchemaViewAggregateFormulaData = {
	aggregateFormulas?: ZohoAnalyticsDataModelingSchemaViewAggregateFormulaList | null;
};

/** JSONArray of the aggregate formulas owned by this view. Returned as an empty array when there are none. */
export type ZohoAnalyticsDataModelingSchemaViewAggregateFormulaList =
	Array<ZohoAnalyticsDataModelingSchemaViewAggregateFormula>;

/** JSONObject that holds the details of an aggregate formula together with its owning view. */
export type ZohoAnalyticsDataModelingSchemaWorkspaceAggregateFormula = {
	/** Unique ID of the aggregate formula. Send this value as formula-id in the Get Aggregate Formula Dependents and Get Aggregate Formula Value APIs. */
	formulaId?: string | null;
	/** Display name of the aggregate formula. */
	formulaName?: string | null;
	/** Aggregate expression of the formula. Returned as an empty string when the calling user does not have edit permission on this particular formula. */
	expression?: string | null;
	/** Description of the aggregate formula. Empty when no description is set. */
	description?: string | null;
	/** Internal numeric code for the result data type of the formula. */
	subtypeId?: number | null;
	/** Display-form internal code for the result data type. The view-scoped Get Aggregate Formula API returns the same information under the key `subtypeName` instead. */
	subtype?: string | null;
	/** ID of the table or view that owns this aggregate formula. This can be a query table as well as a regular table. */
	tableId?: string | null;
	/** Display name of the owning table or view. */
	tableName?: string | null;
	/** Email address of the user who created the formula. */
	createdBy?: string | null;
	/** Time of the last modification to the formula, in epoch milliseconds. */
	modifiedTime?: string | null;
};

/** JSONObject that holds the workspace-wide catalogue of aggregate formulas. */
export type ZohoAnalyticsDataModelingSchemaWorkspaceAggregateFormulaData = {
	aggregateFormulas?: ZohoAnalyticsDataModelingSchemaWorkspaceAggregateFormulaList | null;
};

/** JSONArray of every aggregate formula in the workspace, together with the table or view that owns each one. */
export type ZohoAnalyticsDataModelingSchemaWorkspaceAggregateFormulaList =
	Array<ZohoAnalyticsDataModelingSchemaWorkspaceAggregateFormula>;

/** Response returned on successfully adding a row. */
export type ZohoAnalyticsDataOperationsAddRowResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Details of the row that was added. */
	data?: {
		addedColumns?: ZohoAnalyticsDataOperationsAddedColumns | null;
		invalidColumns?: ZohoAnalyticsDataOperationsInvalidColumns | null;
	} | null;
};

/** JSONObject with the column name as key and the value written into that column as value. */
export type ZohoAnalyticsDataOperationsAddedColumns = {
	/** The value written into that column. NOTE: key is an actual column name in the table. */
	'<column_name>'?: string | null;
};

/** Response returned on successfully uploading a batch. */
export type ZohoAnalyticsDataOperationsBatchImportSuccessResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Details of the batch import job. */
	data?: {
		/** The key identifying this batch import job. Send this batchKey in every subsequent batch. */
		batchKey?: string | null;
		/** The unique ID of the batch import job. Use this with the Get Import Job Details API to track the job. */
		jobId?: string | null;
	} | null;
};

/** JSONObject with the column name as key and the data type identified for that column as value. */
export type ZohoAnalyticsDataOperationsColumnDetails = {
	/** The data type identified for that column. NOTE: key is an actual column name in the table. */
	'<column_name>'?: string | null;
};

/** Response returned on successfully deleting rows. */
export type ZohoAnalyticsDataOperationsDeleteRowsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Details of the rows that were deleted. */
	data?: {
		/** Number of rows deleted. */
		deletedRows?: number | null;
	} | null;
};

export type ZohoAnalyticsDataOperationsExistImportSuccessResponse = {
	status?: string | null;
	summary?: string | null;
	data?: {
		importSummary?: {
			importType?: string | null;
			totalColumnCount?: number | null;
			selectedColumnCount?: number | null;
			totalRowCount?: number | null;
			successRowCount?: number | null;
			warnings?: number | null;
			importOperation?: string | null;
		} | null;
		columnDetails?: Record<string, string> | null;
		importErrors?: string | null;
	} | null;
};

/** Response returned on successfully creating an export job. */
export type ZohoAnalyticsDataOperationsExportJobCreationResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Details of the created export job. */
	data?: {
		/** The unique ID of the export job. Use this with the Get Export Job Details API to track the job. */
		jobId?: string | null;
	} | null;
};

/** Response returned on successfully fetching the details of an export job. */
export type ZohoAnalyticsDataOperationsExportJobDetailsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Details of the specified export job. */
	data?: {
		/** The unique ID of the export job. */
		jobId?: string | null;
		/** Code indicating the current state of the job. - **1001** - JOB NOT INITIATED - wait for a few seconds and repeat the status check. - **1002** - JOB IN PROGRESS - wait for a few seconds and repeat the status check. - **1003** - ERROR OCCURRED - stop the status check and inspect the error message… */
		jobCode?: string | null;
		/** Human readable status of the job. - **JOB NOT INITIATED** - The export job has been acknowledged but has not started yet. - **JOB IN PROGRESS** - The export job is currently being processed. - **ERROR OCCURRED** - The export job stopped because an error occurred. - **JOB COMPLETED** - The export… */
		jobStatus?: string | null;
		/** URL of the Download Exported Data API for this job. Returned only after the job has completed. */
		downloadUrl?: string | null;
		/** Epoch time in milliseconds at which the export job and its file are removed. Set to one hour after the job completed - not after it was created. Returned only after the job has completed. */
		expiryTime?: string | null;
	} | null;
};

/** Response returned on successfully fetching the datasources of a workspace. */
export type ZohoAnalyticsDataOperationsGetDatasourcesResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Datasources present in the workspace. */
	data?: {
		/** JSONArray with the datasources present in the workspace. */
		dataSources?: Array<{
			/** Name of the datasource. */
			datasourceName?: string | null;
			/** The unique ID of the datasource. Absent for local drive uploads and snapshots, which therefore cannot be addressed by Sync Data or Update Datasource Connection. */
			datasourceId?: string | null;
			/** The source from which the data is fetched. */
			source?: string | null;
			/** The format of the source file. Applicable only for file based datasources. */
			fileType?: string | null;
			/** Authentication method used to reach the source. Present for sources that authenticate. */
			authType?: string | null;
			/** Name of the Zoho Databridge agent relaying the connection. Present for local database sources only. */
			databridgeName?: string | null;
			/** Current state of the Zoho Databridge agent. Present for local database sources only. */
			databridgeStatus?: string | null;
			/** Status of the last data sync. */
			lastDataSyncStatus?: string | null;
			/** The time at which data was last synced. */
			lastDataSyncTime?: string | null;
			/** Outcome of the last schema sync. Live Connect datasources only - they sync their structure rather than their data, so lastDataSyncStatus is not returned for them. */
			lastDesignSyncStatus?: string | null;
			/** The time at which the schema was last synced, formatted dd MMMM, yyyy hh:mm:ss a z. Live Connect datasources only; an empty string when it has never run. */
			lastDesignSyncTime?: string | null;
			/** The configured sync schedule. */
			schedule?: string | null;
			/** The time at which the next sync is scheduled. */
			nextScheduleTime?: string | null;
			/** Manual syncs already used today for this connection. */
			syncUsed?: string | null;
			/** Manual syncs permitted per day for this connection. The counter resets daily. */
			totalSyncAllowed?: string | null;
			/** The unique ID of the datasource's single sync interval. Present only when exactly one is configured; with more than one the sync fields move into syncIntervals and this attribute is not returned. */
			syncIntervalId?: string | null;
			syncIntervals?: ZohoAnalyticsDataOperationsSyncIntervals | null;
			tableDetails?: ZohoAnalyticsDataOperationsSyncTableDetails | null;
		}> | null;
	} | null;
};

/** Response returned on successfully fetching the last import details of a view. */
export type ZohoAnalyticsDataOperationsGetLastImportDetailsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Details of the last import performed on the view. Empty when the view has never been loaded. */
	data?: {
		/** Name of the view. */
		viewName?: string | null;
		/** The time at which the last import was performed, formatted dd MMMM, yyyy hh:mm:ss a z. */
		lastImportTime?: string | null;
		/** Status of the last import. Success is also returned when the source had nothing new, in which case the row counts are reported as -1. */
		lastImportStatus?: string | null;
		/** For tables loaded from an emailed attachment, the sender's address. Absent for every other source. */
		importSentFromEmail?: string | null;
		/** Column counts of the last import. */
		columns?: {
			/** Total number of columns present in the imported data. */
			total?: string | null;
			/** Number of columns imported successfully. */
			success?: string | null;
		} | null;
		/** Row counts of the last import. */
		rows?: {
			/** Total number of rows present in the imported data. */
			total?: string | null;
			/** Number of rows imported successfully. */
			success?: string | null;
			/** Number of rows imported with a warning. */
			warning?: string | null;
			/** Number of rows that could not be imported. */
			failed?: string | null;
		} | null;
		/** Errors raised during the last import, as an HTML fragment describing each offending line, field and value. Empty when the import completed without errors. Display or log it rather than parsing it. */
		importErrors?: string | null;
	} | null;
};

/** Response returned on successfully creating an import job. */
export type ZohoAnalyticsDataOperationsImportJobCreationResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Details of the created import job. */
	data?: {
		/** The unique ID of the import job. Use this with the Get Import Job Details API to track the job. */
		jobId?: string | null;
	} | null;
};

/** Response returned on successfully fetching the details of an import job. */
export type ZohoAnalyticsDataOperationsImportJobDetailsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Details of the specified import job. */
	data?: {
		/** The unique ID of the import job. */
		jobId?: string | null;
		/** Code indicating the current state of the job. - **1001** - JOB NOT INITIATED - wait for a few seconds and repeat the status check. - **1002** - JOB IN PROGRESS - wait for a few seconds and repeat the status check. - **1003** - ERROR OCCURRED - stop the status check and inspect the error message… */
		jobCode?: string | null;
		/** Human readable status of the job. - **JOB NOT INITIATED** - The import job has been acknowledged but has not started yet. - **JOB IN PROGRESS** - The import job is currently being processed. - **ERROR OCCURRED** - The import job stopped because an error occurred. - **JOB COMPLETED** - The import… */
		jobStatus?: string | null;
		jobInfo?: ZohoAnalyticsDataOperationsImportJobInfo | null;
		/** Epoch time in milliseconds at which the import job summary expires. The summary is retained for one hour after job completion. */
		expiryTime?: string | null;
		/** Present only for batch-import jobs. The batch key the job was assembled under. Absent for asynchronous imports. */
		batchKey?: string | null;
	} | null;
};

/** Details of the completed import job. Returned only when the job has completed. */
export type ZohoAnalyticsDataOperationsImportJobInfo = {
	/** The ID of the table into which the data was imported. */
	viewId?: string | null;
	importSummary?: ZohoAnalyticsDataOperationsImportSummary | null;
	columnDetails?: ZohoAnalyticsDataOperationsColumnDetails | null;
	/** Errors raised during the import. Empty when the import completed without errors. */
	importErrors?: string | null;
	/** Present when jobCode is 1003. The error code that caused the job to fail. */
	errorCode?: number | null;
	/** Present when jobCode is 1003. The failure detail, often an HTML fragment naming the offending line and field. */
	errorMessage?: string | null;
};

export type ZohoAnalyticsDataOperationsImportSuccessResponse = {
	status?: string | null;
	summary?: string | null;
	data?: {
		viewId?: string | null;
		importSummary?: {
			importType?: string | null;
			totalColumnCount?: number | null;
			selectedColumnCount?: number | null;
			totalRowCount?: number | null;
			successRowCount?: number | null;
			warnings?: number | null;
			importOperation?: string | null;
		} | null;
		columnDetails?: Record<string, string> | null;
		importErrors?: string | null;
	} | null;
};

/** Summary of the data that was imported. */
export type ZohoAnalyticsDataOperationsImportSummary = {
	/** Controls the type of import. */
	importType?: string | null;
	/** Total number of columns present in the imported data. */
	totalColumnCount?: number | null;
	/** Number of columns that were selected for import. */
	selectedColumnCount?: number | null;
	/** Total number of rows present in the imported data. */
	totalRowCount?: number | null;
	/** Number of rows that were imported successfully. */
	successRowCount?: number | null;
	/** Number of warnings raised during the import. */
	warnings?: number | null;
	/** The operation performed on the table. */
	importOperation?: string | null;
};

/** JSONObject with the column name as key and the rejected value as value. Empty when every column in the request was applied. */
export type ZohoAnalyticsDataOperationsInvalidColumns = {
	/** The value that could not be applied to that column. NOTE: key is an actual column name in the table. */
	'<column_name>'?: string | null;
};

/** JSONArray with the sync intervals configured for the datasource. Returned when more than one sync interval is configured. */
export type ZohoAnalyticsDataOperationsSyncIntervals = Array<{
	/** The unique ID of the sync interval. Send this in the Sync Data CONFIG to sync a specific interval. */
	syncIntervalId?: string | null;
	/** Status of the last data sync for this interval. */
	lastDataSyncStatus?: string | null;
	/** The time at which data was last synced for this interval. */
	lastDataSyncTime?: string | null;
	/** The configured sync schedule for this interval. */
	schedule?: string | null;
	/** The time at which the next sync is scheduled for this interval. */
	nextScheduleTime?: string | null;
	/** Number of syncs used for this interval. */
	syncUsed?: string | null;
	tableDetails?: ZohoAnalyticsDataOperationsSyncTableDetails | null;
}>;

/** JSONArray with the details of the tables associated with the datasource. */
export type ZohoAnalyticsDataOperationsSyncTableDetails = Array<{
	/** Name of the table in Zoho Analytics. */
	viewName?: string | null;
	/** ID of the table in Zoho Analytics. */
	viewId?: string | null;
	/** Name of the corresponding table in the source. */
	sourceName?: string | null;
	/** The time at which the table was last synced. */
	lastSyncTime?: string | null;
	/** Status of the last sync for this table. */
	syncStatus?: string | null;
	/** The snapshot's own schedule. Returned for snapshot datasources only. */
	schedule?: string | null;
	/** When the snapshot next runs. Returned for snapshot datasources only. */
	nextScheduleTime?: string | null;
	/** Whether the snapshot schedule is running. Returned for snapshot datasources only. */
	status?: string | null;
}>;

/** Response returned on successfully updating rows. */
export type ZohoAnalyticsDataOperationsUpdateRowsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Details of the rows that were updated. */
	data?: {
		updatedColumns?: ZohoAnalyticsDataOperationsUpdatedColumns | null;
		/** Number of rows updated. */
		updatedRows?: number | null;
		invalidColumns?: ZohoAnalyticsDataOperationsInvalidColumns | null;
		/** Present only when addIfNotExist caused an insert, in which case it is true. Absent on a normal update — test for key presence, not for a false value. */
		newRowAdded?: boolean | null;
	} | null;
};

/** JSONObject with the column name as key and the value written into that column as value. */
export type ZohoAnalyticsDataOperationsUpdatedColumns = {
	/** The value written into that column. NOTE: key is an actual column name in the table. */
	'<column_name>'?: string | null;
};

/** JSONObject holding the full details of the AutoML analysis, including every model trained under it. */
export type ZohoAnalyticsDsmlAutoMLAnalysisDetails = {
	/** Unique ID of the AutoML analysis. */
	id?: string | null;
	/** Name of the AutoML analysis. */
	name?: string | null;
	/** Type of prediction the analysis performs. NOTE: the response returns this value in title case, whereas the Create AutoML Analysis API expects it in upper case. */
	predictionType?: string | null;
	/** Name of the training table on which the analysis was built. */
	trainingTable?: string | null;
	/** Unique ID of the training table on which the analysis was built. */
	trainingTableId?: string | null;
	/** Name of the target column the analysis predicts. */
	targetColumn?: string | null;
	features?: ZohoAnalyticsDsmlAutoMLFeatures | null;
	/** Server memory configuration used, expressed in human-readable form. This corresponds to the `serverOption` value that was sent when the analysis or deployment was created. */
	stack?: string | null;
	/** Current status of the analysis. NOTE: this is the status of the analysis itself, and is distinct from the `status` of the API response. */
	status?: string | null;
	models?: ZohoAnalyticsDsmlAutoMLModelList | null;
	/** Free-text description supplied at creation. */
	description?: string | null;
};

/** JSONObject holding the details of the deployment that was created. */
export type ZohoAnalyticsDsmlAutoMLDeploymentDetails = {
	/** Unique ID of the output table in which the predictions are stored. */
	outputTableId?: string | null;
	/** Unique ID of the deployment that was created. */
	deploymentId?: string | null;
};

/** JSONArray listing the column names from the training table that will be used as input features for training the model. A minimum of 1 and a maximum of 100 features can be sent. */
export type ZohoAnalyticsDsmlAutoMLFeatures = Array<string>;

/** JSONObject holding the details of a single model trained as part of the analysis. */
export type ZohoAnalyticsDsmlAutoMLModelDetails = {
	/** Unique ID of the model. */
	id?: string | null;
	/** Display name of the algorithm the model was trained with. */
	name?: string | null;
	/** Name of the metric used to score the model. The metric depends on the prediction type of the analysis. */
	scoreParamName?: string | null;
	/** Value of the scoring metric achieved by the model, returned as a string. */
	score?: string | null;
	/** Current training status of the model. */
	trainingStatus?: string | null;
	/** Time at which the model was last trained. The timestamp is returned in the `dd MMM yyyy HH:mm:ss` format. */
	lastTrainingTime?: string | null;
	algorithm?: ZohoAnalyticsDsmlModelAlgorithm | null;
	/** Indicates whether a deployment currently exists for the model. */
	isDeployed?: boolean | null;
};

/** JSONArray holding the models trained as part of the analysis. One model is present for each algorithm that was configured when the analysis was created. */
export type ZohoAnalyticsDsmlAutoMLModelList =
	Array<ZohoAnalyticsDsmlAutoMLModelDetails>;

/** Response returned on successfully generating a What-If prediction. */
export type ZohoAnalyticsDsmlAutoMLWhatIfAnalysisResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action that was performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDsmlAutoMLWhatIfAnalysisResponseData | null;
};

/** JSONObject holding the prediction generated for the supplied feature values. */
export type ZohoAnalyticsDsmlAutoMLWhatIfAnalysisResponseData = {
	/** Value predicted by the model for the supplied feature values. */
	predictions?: string | null;
	/** Name of the target column for which the prediction was generated. */
	targetColumn?: string | null;
};

/** Response returned on successfully creating an AutoML analysis deployment. */
export type ZohoAnalyticsDsmlCreateAutoMLAnalysisDeploymentResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action that was performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDsmlCreateAutoMLAnalysisDeploymentResponseData | null;
};

/** JSONObject holding the details of the AutoML analysis deployment that was created. */
export type ZohoAnalyticsDsmlCreateAutoMLAnalysisDeploymentResponseData = {
	deployments?: ZohoAnalyticsDsmlAutoMLDeploymentDetails | null;
};

/** Response returned on successfully creating an AutoML analysis. */
export type ZohoAnalyticsDsmlCreateAutoMLAnalysisResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action that was performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDsmlCreateAutoMLAnalysisResponseData | null;
};

/** JSONObject holding the details of the AutoML analysis that was created. */
export type ZohoAnalyticsDsmlCreateAutoMLAnalysisResponseData = {
	/** Unique ID of the AutoML analysis that was created. */
	id?: string | null;
};

/** JSONArray listing the column names that will be written to the output table as part of the prediction results. A minimum of 1 and a maximum of 100 columns can be sent. */
export type ZohoAnalyticsDsmlDeploymentOutputColumns = Array<string>;

/** Response returned on successfully fetching the details of an AutoML analysis. */
export type ZohoAnalyticsDsmlGetAutoMLAnalysisDetailsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action that was performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDsmlGetAutoMLAnalysisDetailsResponseData | null;
};

/** JSONObject holding the details of the requested AutoML analysis. */
export type ZohoAnalyticsDsmlGetAutoMLAnalysisDetailsResponseData = {
	analysis?: ZohoAnalyticsDsmlAutoMLAnalysisDetails | null;
};

/** Response returned on successfully fetching the AutoML analyses in the organization. */
export type ZohoAnalyticsDsmlGetAutoMLAnalysisInOrgResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action that was performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDsmlGetAutoMLAnalysisInOrgResponseData | null;
};

/** JSONObject holding the AutoML analyses available in the organization. */
export type ZohoAnalyticsDsmlGetAutoMLAnalysisInOrgResponseData = {
	analysis?: ZohoAnalyticsDsmlOrgAnalysisList | null;
};

/** Response returned on successfully fetching the AutoML analyses in the workspace. */
export type ZohoAnalyticsDsmlGetAutoMLAnalysisInWorkspaceResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action that was performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDsmlGetAutoMLAnalysisInWorkspaceResponseData | null;
};

/** JSONObject holding the AutoML analyses available in the workspace. */
export type ZohoAnalyticsDsmlGetAutoMLAnalysisInWorkspaceResponseData = {
	analysis?: ZohoAnalyticsDsmlWorkspaceAnalysisList | null;
};

/** Response returned on successfully fetching the deployment details of an AutoML analysis model. */
export type ZohoAnalyticsDsmlGetDeploymentsForModelResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the action that was performed. */
	summary?: string | null;
	data?: ZohoAnalyticsDsmlGetDeploymentsForModelResponseData | null;
};

/** JSONObject holding the deployment configured for the model. */
export type ZohoAnalyticsDsmlGetDeploymentsForModelResponseData = {
	deployments?: ZohoAnalyticsDsmlModelDeploymentDetails | null;
};

/** JSONObject with the algorithm name as key and the hyperparameter configuration used to train the model as value. */
export type ZohoAnalyticsDsmlModelAlgorithm = {
	'<algorithm_name>'?: ZohoAnalyticsDsmlModelAlgorithmParameters | null;
};

/** JSONObject with the hyperparameter name as key and its configured value as value. NOTE: the values are returned as strings, even for the hyperparameters that are documented as Integer or Decimal in the Create AutoML Analysis API. */
export type ZohoAnalyticsDsmlModelAlgorithmParameters = {
	/** The configured value of that hyperparameter. NOTE: key should be a hyperparameter name valid for the algorithm. */
	'<parameter_name>'?: string | null;
};

/** JSONObject holding the details of the deployment configured for the model. */
export type ZohoAnalyticsDsmlModelDeploymentDetails = {
	/** Unique ID of the deployment. */
	deploymentId?: string | null;
	/** Unique ID of the AutoML analysis the deployment belongs to. */
	analysisId?: string | null;
	/** Name of the input table from which the data is read. */
	inputTable?: string | null;
	/** Unique ID of the input table from which the data is read. */
	inputTableId?: string | null;
	/** Name of the output table in which the prediction results are stored. */
	outputTable?: string | null;
	/** Unique ID of the output table in which the prediction results are stored. */
	outputTableId?: string | null;
	/** Status of the most recent run of the deployment. NOTE: this is distinct from the `status` of the API response. */
	status?: string | null;
	/** Time at which the deployment was last run. The timestamp is returned in the `dd MMM yyyy HH:mm:ss` format. */
	lastDeploymentTime?: string | null;
	outputColumns?: ZohoAnalyticsDsmlDeploymentOutputColumns | null;
	/** Name of the column in which the predictions are generated. */
	predictionColumn?: string | null;
	/** Server memory configuration used, expressed in human-readable form. This corresponds to the `serverOption` value that was sent when the analysis or deployment was created. */
	stack?: string | null;
	/** Specifies how the prediction results are imported into the output table. NOTE: the response returns this value in lower case, whereas the Create AutoML Analysis Deployment API expects it in upper case. */
	importType?: string | null;
};

/** JSONArray holding the AutoML analyses available across the organization. */
export type ZohoAnalyticsDsmlOrgAnalysisList =
	Array<ZohoAnalyticsDsmlOrgAnalysisSummary>;

/** JSONObject holding the summary of a single AutoML analysis in the organization, along with the workspace it belongs to. */
export type ZohoAnalyticsDsmlOrgAnalysisSummary = {
	/** Unique ID of the AutoML analysis. */
	id?: string | null;
	/** Name of the AutoML analysis. */
	name?: string | null;
	/** Type of prediction the analysis performs. NOTE: the response returns this value in title case, whereas the Create AutoML Analysis API expects it in upper case. */
	predictionType?: string | null;
	/** Name of the training table on which the analysis was built. */
	trainingTable?: string | null;
	/** Unique ID of the training table on which the analysis was built. */
	trainingTableId?: string | null;
	/** Indicates whether the analysis is still a draft and has not been trained. */
	isDraft?: boolean | null;
	/** Unique ID of the workspace that holds the analysis. */
	workspaceId?: string | null;
	/** Name of the workspace that holds the analysis. */
	workspaceName?: string | null;
};

/** JSONArray holding the AutoML analyses available in the workspace. */
export type ZohoAnalyticsDsmlWorkspaceAnalysisList =
	Array<ZohoAnalyticsDsmlWorkspaceAnalysisSummary>;

/** JSONObject holding the summary of a single AutoML analysis in the workspace. */
export type ZohoAnalyticsDsmlWorkspaceAnalysisSummary = {
	/** Unique ID of the AutoML analysis. */
	id?: string | null;
	/** Name of the AutoML analysis. */
	name?: string | null;
	/** Type of prediction the analysis performs. NOTE: the response returns this value in title case, whereas the Create AutoML Analysis API expects it in upper case. */
	predictionType?: string | null;
	/** Name of the training table on which the analysis was built. */
	trainingTable?: string | null;
	/** Unique ID of the training table on which the analysis was built. */
	trainingTableId?: string | null;
	/** Indicates whether the analysis is still a draft and has not been trained. */
	isDraft?: boolean | null;
};

/** Response returned by the Get Meta Details From Name API. */
export type ZohoAnalyticsOrgManagementGetMetaDetailsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the resolved workspace and view details. */
	data?: {
		workspaces?: ZohoAnalyticsOrgManagementMetaWorkspaceDetails | null;
		views?: ZohoAnalyticsOrgManagementMetaViewDetails | null;
	} | null;
};

export type ZohoAnalyticsOrgManagementGetOrgAccessRestrictionsResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** Localised operation summary. "Get org access restrictions" for this API. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** The master switch. Always present. false for an organisation that has never configured access restrictions. When false, none of the settings below are enforced. */
		accessRestrictionEnabled?: boolean | null;
		/** Sharing restriction. Always present. */
		shareViews?: {
			/** true when views can be shared only to users from trustedDomains. Always present. */
			domainRestrictionEnabled?: boolean | null;
			/** Trusted domains for sharing. Always present; [] when none. Returned even when domainRestrictionEnabled is false. */
			trustedDomains?: Array<string> | null;
		} | null;
		/** Private link settings. Always present. */
		privateLinks?: {
			/** true when private links can be generated. Always present. */
			enabled?: boolean | null;
			/** true when private links admit only users from trustedDomains. Always present. */
			domainRestrictionEnabled?: boolean | null;
			/** Trusted domains for private links. Always present; [] when none. */
			trustedDomains?: Array<string> | null;
		} | null;
		/** Public view settings. Always present. */
		publicViews?: {
			/** true when views can be made public. Always present. */
			enabled?: boolean | null;
			/** true when public views admit only users from trustedDomains. Always present. */
			domainRestrictionEnabled?: boolean | null;
			/** Trusted domains for public views. Always present; [] when none. */
			trustedDomains?: Array<string> | null;
		} | null;
		/** Export settings. Always present. */
		exportViews?: {
			/** true when views and data can be exported. Always present. */
			enabled?: boolean | null;
		} | null;
		/** Email view settings. Always present. */
		emailViews?: {
			/** true when views can be emailed. Always present. Reports false after export has been disabled. */
			enabled?: boolean | null;
			/** true when emails can go only to trustedDomains. Always present. */
			domainRestrictionEnabled?: boolean | null;
			/** Trusted domains for email. Always present; [] when none. */
			trustedDomains?: Array<string> | null;
		} | null;
	} | null;
};

/** Response returned by the Get Org Dashboards API. */
export type ZohoAnalyticsOrgManagementGetOrgDashboardsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the dashboards on this page and the paging information. */
	data?: {
		views?: ZohoAnalyticsOrgManagementOrgDashboardList | null;
		pageDetails?: ZohoAnalyticsOrgManagementOrgDashboardPageDetails | null;
	} | null;
};

/** Response returned by the Get Org Recent Items API. */
export type ZohoAnalyticsOrgManagementGetOrgRecentItemsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the recent-item list. */
	data?: {
		views?: ZohoAnalyticsOrgManagementOrgRecentItemList | null;
	} | null;
};

/** Response returned by the Get Org Workspaces API. */
export type ZohoAnalyticsOrgManagementGetOrgWorkspacesResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the workspace list. */
	data?: {
		workspaces?: ZohoAnalyticsOrgManagementOrgWorkspaceList | null;
	} | null;
};

/** Response returned by the Get Resource Details API. */
export type ZohoAnalyticsOrgManagementGetResourceDetailsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the resource usage list. */
	data?: {
		resourceDetails?: ZohoAnalyticsOrgManagementResourceDetails | null;
	} | null;
};

/** Response returned by the Get Subscription Details API. */
export type ZohoAnalyticsOrgManagementGetSubscriptionDetailsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the subscription details. */
	data?: {
		subscription?: ZohoAnalyticsOrgManagementSubscription | null;
	} | null;
};

export type ZohoAnalyticsOrgManagementGetWorkspaceAccessRestrictionsResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** Localised operation summary. "Get workspace access restrictions" for this API. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** The organisation's master switch, not a workspace setting. Always present. When false, nothing below is enforced. */
		accessRestrictionEnabled?: boolean | null;
		/** Where the values below come from. Always present. See configurationSource Values. */
		configurationSource?: string | null;
		/** Sharing restriction in effect. Always present. Fields as in Get Org Access Restrictions. */
		shareViews?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** Private link settings in effect. Always present. */
		privateLinks?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** Public view settings in effect. Always present. */
		publicViews?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** Export settings in effect. Always present. */
		exportViews?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** Email view settings in effect. Always present. */
		emailViews?: Record<string, ZohoAnalyticsJsonValue> | null;
	} | null;
};

/** JSONObject that holds the resolved view details. Returned only when `viewName` is sent in the CONFIG parameter. */
export type ZohoAnalyticsOrgManagementMetaViewDetails = {
	/** ID of the view. Send this value as `<view-id>` in view-scoped API URLs. */
	viewId?: string | null;
	/** Display name of the view, echoed from the request. */
	viewName?: string | null;
	/** Description of the view. Returns an empty string when no description is set. */
	viewDesc?: string | null;
	/** Type of the view, such as Table, AnalysisView, Pivot, SummaryView, Query Table, or Dashboard. */
	viewType?: string | null;
};

/** JSONObject that holds the resolved workspace details. */
export type ZohoAnalyticsOrgManagementMetaWorkspaceDetails = {
	/** ID of the workspace. Send this value as `<workspace-id>` in workspace-scoped API URLs. */
	workspaceId?: string | null;
	/** Display name of the workspace, echoed from the request. */
	workspaceName?: string | null;
	/** Description of the workspace. Returns an empty string when no description is set. */
	workspaceDesc?: string | null;
	/** ID of the organisation that owns the workspace. */
	orgId?: string | null;
};

/** JSONArray that holds the dashboards on this page. It is always present, and is empty when nothing is visible to the caller. The array is named views although every entry is a dashboard. */
export type ZohoAnalyticsOrgManagementOrgDashboardList =
	Array<ZohoAnalyticsOrgManagementOrgDashboardView>;

/** JSONObject that holds the paging information of the result. It is always present. */
export type ZohoAnalyticsOrgManagementOrgDashboardPageDetails = {
	/** The page that was returned. */
	pageNo?: number | null;
	/** The page size that was used. */
	recordsPerPage?: number | null;
	/** Returns true when at least one more dashboard exists after this page. It is worked out after duplicate entries, and entries a custom role does not allow, have been removed from the page, so a page can hold fewer entries than recordsPerPage. */
	hasNextPage?: boolean | null;
};

/** JSONObject that holds one dashboard the calling user may read. */
export type ZohoAnalyticsOrgManagementOrgDashboardView = {
	/** ID of the dashboard. */
	viewId?: string | null;
	/** Name of the dashboard. */
	viewName?: string | null;
	/** Description of the dashboard. Returns an empty string when no description is set. */
	viewDesc?: string | null;
	/** Type of the view. This API returns dashboards alone, so the value is always Dashboard. */
	viewType?: string | null;
	/** ID of the parent view. Returns an empty string when the dashboard has no parent. */
	parentViewId?: string | null;
	/** ID of the folder that holds the dashboard. A dashboard that is in no folder is reported as the string null. */
	folderId?: string | null;
	/** Creation time of the dashboard, as epoch milliseconds returned as a string. */
	createdTime?: string | null;
	/** Email address of the dashboard owner. Returns an empty string when the caller is not an active user of the owning organisation, and the key is omitted when no address can be resolved. */
	createdBy?: string | null;
	/** Time the dashboard was last changed, as epoch milliseconds returned as a string. It covers both the last data change and the last design change. */
	lastModifiedTime?: string | null;
	/** Email address of the user who last changed the dashboard. It follows the same empty-string and omission rules as createdBy. */
	lastModifiedBy?: string | null;
	/** Returns true when the calling user has marked the dashboard as a favourite. It describes the caller rather than the dashboard. */
	isFavorite?: boolean | null;
	/** Email address of the user who shared the dashboard with the caller. It follows the same empty-string and omission rules as createdBy, and the key is left out whenever no address is available for the sharer. */
	sharedBy?: string | null;
	/** ID of the workspace that holds the dashboard. */
	workspaceId?: string | null;
	/** ID of the organisation that owns the workspace. */
	orgId?: string | null;
};

/** JSONObject that holds one view the calling user opened recently. */
export type ZohoAnalyticsOrgManagementOrgRecentItem = {
	/** ID of the view. */
	viewId?: string | null;
	/** Name of the view as it was recorded in the recent-items entry. It is not looked up live. */
	viewName?: string | null;
	/** Type of the view. */
	viewType?: string | null;
	/** ID of the workspace that holds the view. */
	workspaceId?: string | null;
	/** Name of the workspace as it was recorded in the recent-items entry. It is not looked up live. */
	workspaceName?: string | null;
	/** Time the caller last opened the view, as epoch milliseconds returned as a string. */
	viewLastAccessedTime?: string | null;
};

/** JSONArray that holds the recent items of the calling user, newest first. It is always present, holds at most 20 entries, and is empty when the caller has no visible history in the organisation. */
export type ZohoAnalyticsOrgManagementOrgRecentItemList =
	Array<ZohoAnalyticsOrgManagementOrgRecentItem>;

/** JSONObject that holds one workspace of the organisation that the calling user can reach. */
export type ZohoAnalyticsOrgManagementOrgWorkspace = {
	/** ID of the workspace. Send this value as `<workspace-id>` in workspace-scoped API URLs. */
	workspaceId?: string | null;
	/** Name of the workspace. */
	workspaceName?: string | null;
	/** Description of the workspace. Returns an empty string when no description is set. */
	workspaceDesc?: string | null;
	/** ID of the organisation that owns the workspace. */
	orgId?: string | null;
	/** Creation time of the workspace, as epoch milliseconds returned as a string. */
	createdTime?: string | null;
	/** Email address of the workspace owner. The key is omitted when no address can be resolved. */
	createdBy?: string | null;
	/** Returns true when this is the default workspace of the calling user. It is a per-user setting rather than a property of the workspace, so two users can see different values for the same workspace. */
	isDefault?: boolean | null;
};

/** JSONArray that holds the workspaces of the organisation that the calling user can reach. It is always present, and is empty when nothing is visible to the caller. */
export type ZohoAnalyticsOrgManagementOrgWorkspaceList =
	Array<ZohoAnalyticsOrgManagementOrgWorkspace>;

/** JSONObject that holds the usage details of a single resource type. */
export type ZohoAnalyticsOrgManagementResourceDetail = {
	/** Identifier of the resource type. - **users** - Paid user seats. These users can create and edit views. - **roUsers** - Read-only viewer seats. - **workspaces** - Workspaces allowed in the organisation. - **rows** - Data rows allowed across all tables. - **queryTables** - Query Tables allowed in… */
	resourceName?: string | null;
	resourceUsage?: ZohoAnalyticsOrgManagementResourceUsage | null;
};

/** JSONArray that holds one usage entry for every resource type governed by the plan. */
export type ZohoAnalyticsOrgManagementResourceDetails =
	Array<ZohoAnalyticsOrgManagementResourceDetail>;

/** JSONObject that holds the allocation and consumption figures of a single resource. */
export type ZohoAnalyticsOrgManagementResourceUsage = {
	/** Total allocation of the resource under the current plan. Returns `Unlimited` when the plan places no cap on the resource. */
	allocated?: string | null;
	/** Quantity of the resource consumed so far. */
	used?: string | null;
	/** Allocation still available, calculated as allocated minus used. Returns `Unlimited` when the resource is uncapped. */
	remaining?: string | null;
	/** Additional context about the resource limit. Returns an empty string when no remarks apply. */
	remarks?: string | null;
};

/** JSONObject that holds the subscription details of the organisation. */
export type ZohoAnalyticsOrgManagementSubscription = {
	/** Name of the active subscription plan, such as Basic, Standard, Premium, Enterprise, or Ultimate. */
	planName?: string | null;
	/** Add-on purchases active on the organisation. Returns an empty string when no add-ons have been purchased. */
	addOns?: string | null;
	/** Next billing or renewal date of the organisation, in human-readable format. Returns `-1` when the organisation is on a trial, is on an internal plan with no billing cycle, or when a billing date does not apply. */
	billingDate?: string | null;
	/** Denotes whether the organisation is currently on an active trial period. */
	trialStatus?: boolean | null;
	/** Date and time at which the trial period ends, in the standard Java date format. Returned only when `trialStatus` is true. */
	trialEndsOn?: string | null;
};

/** Response returned when a dashboard is created. */
export type ZohoAnalyticsReportsDashboardsCreateDashboardResponse = {
	/** Result of the request. */
	status?: string | null;
	/** Human readable message describing the result. */
	summary?: string | null;
	data?: ZohoAnalyticsReportsDashboardsCreateDashboardResponseData | null;
};

/** Identifiers of the newly created dashboard. */
export type ZohoAnalyticsReportsDashboardsCreateDashboardResponseData = {
	/** ID of the newly created dashboard. It is the same value returned as objId by Get Dashboard Metadata and as viewId by the listing APIs. */
	dashboardId?: string | null;
	/** Display name of the newly created dashboard, as stored. */
	displayName?: string | null;
};

/** Response returned when an analysis view is created. */
export type ZohoAnalyticsReportsDashboardsCreateReportResponse = {
	/** Result of the request. */
	status?: string | null;
	/** Human readable message describing the result. */
	summary?: string | null;
	data?: ZohoAnalyticsReportsDashboardsCreateReportResponseData | null;
};

/** Identifiers of the newly created analysis view. */
export type ZohoAnalyticsReportsDashboardsCreateReportResponseData = {
	/** ID of the newly created analysis view. Use it in the URL of later Update Analysis View and Get Report Metadata calls. */
	viewId?: string | null;
};

/** Per-format export control. Any sub-key you omit is stored as "false". */
export type ZohoAnalyticsReportsDashboardsDashboardAllowExport = {
	/** Controls whether CSV export is allowed. */
	csv?: string | null;
	/** Controls whether Excel export is allowed. */
	excel?: string | null;
	/** Controls whether HTML export is allowed. */
	html?: string | null;
	/** Controls whether image export is allowed. */
	image?: string | null;
	/** Controls whether PDF export is allowed. */
	pdf?: string | null;
	/** Controls whether export to Zoho Sheet is allowed. */
	zohoSheet?: string | null;
};

/** JSONObject describing the border of a dashboard card. */
export type ZohoAnalyticsReportsDashboardsDashboardCardBorder = {
	/** Border colour. */
	color?: string | null;
	/** Border width. One value is written to all four edges. */
	width?: number | null;
};

/** JSONObject of card-level key/value properties. Stored on non-VIEW cards (values must be strings; htmlBgColor only as rgb(r, g, b)); on VIEW cards it is overwritten with {} on every write. Never returned by the read API. */
export type ZohoAnalyticsReportsDashboardsDashboardCardProperties = {
	/** Value of that card property. NOTE: the key should be a card property name supported for the card type. */
	'<property_name>'?: string | null;
};

/** JSONObject styling the title or the description text of a dashboard card. Every scalar in this object is returned as a string. */
export type ZohoAnalyticsReportsDashboardsDashboardCardTextStyleMetadata = {
	font?: ZohoAnalyticsReportsDashboardsDashboardFontMetadata | null;
	border?: ZohoAnalyticsReportsDashboardsDashboardCardBorder | null;
};

/** JSONObject controlling the animation effect applied to the charts on the dashboard. Every scalar in this object is returned as a string. */
export type ZohoAnalyticsReportsDashboardsDashboardChartEffectMetadata = {
	/** Controls whether a chart effect is applied. Mandatory whenever `chartEffect` is sent. Returned as a string. */
	apply?: string | null;
	/** Effect variant applied when `apply` is 2. Returned as a string. */
	type?: string | null;
};

/** The stored dashboard configuration as returned by Read Dashboard Metadata. layout is returned as a genuine nested object (it is written as a string); theme numbers come back as strings; card IDs are renumbered; layoutType, card properties and image_properties are never returned. With include set… */
export type ZohoAnalyticsReportsDashboardsDashboardConfigMetadata = {
	/** ID of the dashboard. It can be used directly as the dashboard ID in the Update Dashboard URL. */
	objId?: string | null;
	/** Display name of the dashboard. */
	displayName?: string | null;
	/** Description of the dashboard. An empty string when none is set. */
	description?: string | null;
	themes?: ZohoAnalyticsReportsDashboardsDashboardThemesMetadata | null;
	settings?: ZohoAnalyticsReportsDashboardsDashboardSettings | null;
	layout?: ZohoAnalyticsReportsDashboardsDashboardLayout | null;
};

/** JSONObject describing a font configuration. Every scalar in this object is returned as a string. */
export type ZohoAnalyticsReportsDashboardsDashboardFontMetadata = {
	/** Font color, as a hex code. */
	color?: string | null;
	/** Name of the font family. */
	family?: string | null;
	/** Font size in points. Returned as a string between "7" and "24". */
	size?: string | null;
	/** Style applied to the font. */
	style?: string | null;
};

/** JSONObject configuring a linear gradient, applied when the gradient `mode` is linear. Every scalar in this object is returned as a string. */
export type ZohoAnalyticsReportsDashboardsDashboardGradientLinearMetadata = {
	/** Angle of the linear gradient, in degrees. Returned as a string between "-270" and "270". */
	angle?: string | null;
};

/** JSONObject configuring a radial gradient, applied when the gradient `mode` is radial. Every scalar in this object is returned as a string. */
export type ZohoAnalyticsReportsDashboardsDashboardGradientRadialMetadata = {
	/** Horizontal focal point of the radial gradient. Returned as a string between "0" and "180". */
	x?: string | null;
	/** Vertical focal point of the radial gradient. Returned as a string between "0" and "180". */
	y?: string | null;
};

/** The decoded layout: a JSONObject keyed by string card IDs ("1", "2", ...), each value a card. On Create and Update it travels inside CONFIG as a JSON-encoded STRING (layout is declared as text and parsed as a nested document); Read returns it as a genuine object. */
export type ZohoAnalyticsReportsDashboardsDashboardLayout = {
	'<card_index>'?: ZohoAnalyticsReportsDashboardsDashboardLayoutCard | null;
};

/** One card placed on the 80-unit grid. The key of the entry in layout is an arbitrary string card ID; the read API renumbers cards from "1" in storage order. Rules are enforced in order: all five positional fields present (7479), correct JSON types (7486), recognised type (7485), inside the grid… */
export type ZohoAnalyticsReportsDashboardsDashboardLayoutCard = {
	/** Card kind; decides which further fields are required and the minimum size. */
	type?: string | null;
	/** Width in grid units. left + width must not exceed 80. USERFILTERS must be 80. */
	width?: number | null;
	/** Height in grid units (per-type minimum applies). */
	height?: number | null;
	/** Zero-based horizontal offset. */
	left?: number | null;
	/** Zero-based vertical offset. */
	top?: number | null;
	/** VIEW cards: display name of the embedded report, matched case-insensitively. */
	viewName?: string | null;
	/** DELETED cards: ID of the removed view (optional). */
	viewId?: string | null;
	/** HTML, TITLE, PARA, IMAGE and EMBED cards: non-empty content (7483 otherwise). IMAGE: a digits-only value is a stored file ID. XSS-filtered on write. */
	content?: string | null;
	properties?: ZohoAnalyticsReportsDashboardsDashboardCardProperties | null;
	image_properties?: ZohoAnalyticsReportsDashboardsDashboardCardProperties | null;
	/** DELETED cards in read responses: why the card is a placeholder. Not a write key. */
	respContent?: string | null;
};

/** Accepted but unsupported: passes schema validation and is stored, but its conditional validation is disabled in the current build. Do not depend on it. */
export type ZohoAnalyticsReportsDashboardsDashboardPalette = {
	chart?: ZohoAnalyticsReportsDashboardsDashboardPaletteChart | null;
};

/** JSONObject naming the chart color palette. */
export type ZohoAnalyticsReportsDashboardsDashboardPaletteChart = {
	/** Name of the chart color palette. */
	type?: string | null;
};

/** Viewer behaviour flags. Supplying a partial object writes only those keys (no merge with defaults). Boolean flags are the strings "true" / "false" as shown in the reference samples; the read API returns them in that form. */
export type ZohoAnalyticsReportsDashboardsDashboardSettings = {
	/** Controls whether a global user filter is applied across all cards. */
	enableGlobalUF?: string | null;
	/** Controls whether the global value based user filter is enabled. */
	enableGlobalValueUF?: string | null;
	/** Controls whether charts are auto-aligned to the grid. */
	smartAlignCharts?: string | null;
	allowExport?: ZohoAnalyticsReportsDashboardsDashboardAllowExport | null;
	/** Controls whether contextual chart options are shown to viewers. */
	showContextualOptions?: string | null;
	/** Controls whether AI insights can be embedded in the dashboard. */
	allowEmbedInsights?: string | null;
	/** Controls whether sort options are shown in viewer mode. */
	enableSortMenu?: string | null;
	/** Controls whether charts can act as filters for the other charts on the dashboard. */
	reportAsFilter?: string | null;
	/** Controls whether column level options are hidden in viewer mode. */
	hideColumnOptions?: string | null;
	/** Controls whether view, update and delete interactions are allowed. */
	allowVUD?: string | null;
	/** Controls whether AI powered insights are enabled. */
	allowInsights?: string | null;
	/** Controls whether the dashboard is stretched to fill the browser width. */
	fitToWidth?: string | null;
	/** Target page layout. Default web. mobile is not a valid value. */
	layoutType?: string | null;
	/** Fixed layout width in pixels. Default "1279". */
	layoutWidth?: string | null;
	/** Controls whether drill-down on chart data points is enabled. */
	allowDrillDown?: string | null;
	/** Controls whether user filter values are applied immediately, without a submit button. */
	applyImmediateUF?: string | null;
	/** Controls whether the time-slicer user filter component is enabled. */
	timeSlicer?: string | null;
	/** Controls whether the map view is synchronized across the dashboard cards. */
	mapSync?: string | null;
	/** Alias of allowExport used as a single master switch. Reads back as allowExport. */
	allowAllExport?: string | null;
};

/** JSONObject controlling the styling applied to every card on the dashboard. Every scalar in this object is returned as a string. */
export type ZohoAnalyticsReportsDashboardsDashboardThemeCardMetadata = {
	/** Background color of the card, as a hex code. */
	background?: string | null;
	/** Opacity of the card background. Returned as a string between "0" and "1". */
	opacity?: string | null;
	/** Blur radius applied behind the card. Returned as a string between "0" and "50". */
	blur?: string | null;
	/** Corner radius of the card. Returned as a string between "0" and "20". */
	radius?: string | null;
	/** Outer margin of the card. Returned as a string between "0" and "10". */
	margin?: string | null;
	/** Shadow style applied to the card. Returned as a string. */
	shadow?: string | null;
	paletteType?: string | null;
	border?: ZohoAnalyticsReportsDashboardsDashboardCardBorder | null;
	title?: ZohoAnalyticsReportsDashboardsDashboardCardTextStyleMetadata | null;
	desc?: ZohoAnalyticsReportsDashboardsDashboardCardTextStyleMetadata | null;
};

/** JSONObject configuring a gradient background, applied when the theme `type` is gradient. Every scalar in this object is returned as a string. */
export type ZohoAnalyticsReportsDashboardsDashboardThemeGradientMetadata = {
	/** Fallback background color, as a hex code. */
	background?: string | null;
	/** Color the gradient starts from, as a hex code. */
	startColor?: string | null;
	/** Color the gradient ends at, as a hex code. */
	endColor?: string | null;
	/** Direction mode of the gradient. */
	mode?: string | null;
	linear?: ZohoAnalyticsReportsDashboardsDashboardGradientLinearMetadata | null;
	radial?: ZohoAnalyticsReportsDashboardsDashboardGradientRadialMetadata | null;
};

/** JSONObject configuring an image background, applied when the theme `type` is image. Every scalar in this object is returned as a string. */
export type ZohoAnalyticsReportsDashboardsDashboardThemeImageMetadata = {
	/** URL of the background image. */
	url?: string | null;
	/** Fallback color rendered behind the image, as a hex code. */
	background?: string | null;
	/** Brightness adjustment applied to the image. Returned as a string between "-100" and "100". */
	brightness?: string | null;
	/** Contrast adjustment applied to the image. Returned as a string between "-100" and "100". */
	contrast?: string | null;
	/** Transparency of the image as a percentage, sent as a string between "0" and "100". */
	transparency?: string | null;
	/** Controls whether the image is flipped. */
	flip?: string | null;
	/** Strategy used to fit the image to the dashboard. */
	fitType?: string | null;
};

/** JSONObject configuring a solid background, applied when the theme `type` is solid. */
export type ZohoAnalyticsReportsDashboardsDashboardThemeSolid = {
	/** Background colour. */
	background?: string | null;
};

/** JSONObject holding the visual theme of the dashboard. Sending `default` as "true" resets the theme and causes every other attribute here to be ignored. Every scalar in this object is returned as a string. */
export type ZohoAnalyticsReportsDashboardsDashboardThemesMetadata = {
	/** Resets the theme to the built-in defaults. When it is "true", all other theme attributes are ignored. */
	default?: string | null;
	/** Background fill style of the dashboard. */
	type?: string | null;
	/** Number of the preset layout theme. Returned as a string between "1" and "6". */
	layoutType?: string | null;
	solid?: ZohoAnalyticsReportsDashboardsDashboardThemeSolid | null;
	gradient?: ZohoAnalyticsReportsDashboardsDashboardThemeGradientMetadata | null;
	image?: ZohoAnalyticsReportsDashboardsDashboardThemeImageMetadata | null;
	font?: ZohoAnalyticsReportsDashboardsDashboardFontMetadata | null;
	card?: ZohoAnalyticsReportsDashboardsDashboardThemeCardMetadata | null;
	chartEffect?: ZohoAnalyticsReportsDashboardsDashboardChartEffectMetadata | null;
	palette?: ZohoAnalyticsReportsDashboardsDashboardPalette | null;
};

/** JSONArray of the values the filter matches on, or the ranking specification when `filterType` is ranking. */
export type ZohoAnalyticsReportsDashboardsFilterValues = Array<string>;

/** Response carrying the stored configuration of a dashboard. */
export type ZohoAnalyticsReportsDashboardsGetDashboardMetadataResponse = {
	/** Result of the request. */
	status?: string | null;
	/** Human readable message describing the result. */
	summary?: string | null;
	data?: ZohoAnalyticsReportsDashboardsGetDashboardMetadataResponseData | null;
};

/** Wrapper holding the stored dashboard configuration. */
export type ZohoAnalyticsReportsDashboardsGetDashboardMetadataResponseData = {
	dashboardConfig?: ZohoAnalyticsReportsDashboardsDashboardConfigMetadata | null;
};

/** Response carrying the stored configuration of an analysis view. */
export type ZohoAnalyticsReportsDashboardsGetReportMetadataResponse = {
	/** Result of the request. */
	status?: string | null;
	/** Human readable message describing the result. */
	summary?: string | null;
	data?: ZohoAnalyticsReportsDashboardsGetReportMetadataResponseData | null;
};

/** Wrapper holding the stored view configuration. */
export type ZohoAnalyticsReportsDashboardsGetReportMetadataResponseData = {
	reportConfig?: ZohoAnalyticsReportsDashboardsReportConfigMetadata | null;
};

/** One group of y-axes merged onto a single scale. */
export type ZohoAnalyticsReportsDashboardsMergeAxisGroup = {
	/** Zero-based indexes of the Y-axis columns merged onto one scale. */
	axisIndex?: Array<number> | null;
	/** Label of the merged axis. */
	labelName?: string | null;
};

/** JSONArray of Y-axis merge groups, required when isAxisMerge is true (and isAxisMerge must be true whenever this array is non-empty). Maximum 10 entries. */
export type ZohoAnalyticsReportsDashboardsMergeAxisInfo =
	Array<ZohoAnalyticsReportsDashboardsMergeAxisGroup>;

/** The stored definition of the report as returned by Read Report Metadata. It is a summary, not a round-trippable CONFIG: folderId, settings, drillActionConfig and modifiedPaths are never returned, and several values change on the way out. */
export type ZohoAnalyticsReportsDashboardsReportConfigMetadata = {
	title?: string | null;
	description?: string | null;
	/** May be widget for widget-backed views, which Create and Update reject with 8509. */
	reportType?: string | null;
	/** Present only when the stored chart and sub-chart types map back to a known name; reverse-derived, so aliases collapse. */
	chartType?: string | null;
	/** Returned by the read, rejected by Update (8542). */
	baseTableName?: string | null;
	isAxisMerge?: boolean | null;
	mergeAxisInfo?: ZohoAnalyticsReportsDashboardsMergeAxisInfo | null;
	axisColumns?: ZohoAnalyticsReportsDashboardsReportMetadataAxisColumns | null;
	filters?: ZohoAnalyticsReportsDashboardsReportMetadataFilters | null;
	userFilters?: ZohoAnalyticsReportsDashboardsReportMetadataUserFilters | null;
};

/** One axis column as stored. type is always returned lowercase; operation and chartType are reverse-derived from storage, so aliases collapse (see Round-tripping a report). */
export type ZohoAnalyticsReportsDashboardsReportMetadataAxisColumn = {
	/** Shelf, always lowercase. A tooltip column may be returned as group, which Create and Update reject. */
	type?: string | null;
	/** Column display name in its stored casing. */
	columnName?: string | null;
	/** Always returned, even where it was omitted on write. */
	tableName?: string | null;
	/** Reverse-derived from storage: average/avg, absquarter/quarteryear, absmonth/monthyear, absweek/weekyear, actual/geo and variance/dc/distinctcount collapse, and all date distinct-count operations share one stored marker. */
	operation?: string | null;
};

/** JSONArray of the axis columns stored for the view. Only type, columnName, tableName and operation are returned; displayName, sort, rangeSize, windowFunction, format and geoRole are not. */
export type ZohoAnalyticsReportsDashboardsReportMetadataAxisColumns =
	Array<ZohoAnalyticsReportsDashboardsReportMetadataAxisColumn>;

/** One static filter as stored. wildcard, rankingColumn, rankingColumnDateSubType and additionalDetails are not returned; values are reconstructed by splitting the stored criteria on commas. */
export type ZohoAnalyticsReportsDashboardsReportMetadataFilter = {
	tableName?: string | null;
	columnName?: string | null;
	/** Date filters created with actual, range or daterange may be returned as any of the three. */
	operation?: string | null;
	/** Several input values collapse on read, e.g. absmonth / monthyear / month. */
	filterType?: string | null;
	values?: ZohoAnalyticsReportsDashboardsFilterValues | null;
	exclude?: boolean | null;
};

/** JSONArray of the static filters as stored. */
export type ZohoAnalyticsReportsDashboardsReportMetadataFilters =
	Array<ZohoAnalyticsReportsDashboardsReportMetadataFilter>;

/** One user filter as stored. Only tableName, columnName and operation are returned; for date columns operation carries a filterType-shaped value that is not valid on write (8166). */
export type ZohoAnalyticsReportsDashboardsReportMetadataUserFilter = {
	tableName?: string | null;
	columnName?: string | null;
	operation?: string | null;
};

/** JSONArray of the user filters as stored, reduced to three keys. */
export type ZohoAnalyticsReportsDashboardsReportMetadataUserFilters =
	Array<ZohoAnalyticsReportsDashboardsReportMetadataUserFilter>;

export type ZohoAnalyticsSchedulesAlertsCreateAlertResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** "Create alert" for this API. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** Id of the alert just created, numeric but serialised as a string. This is the <alert-id> for Get Alert Configuration, Update Alert, Change Alert Status, Run Alert, Get Alert Events, and the alertIds array of Delete Alerts. */
		alertId?: string | null;
	} | null;
};

/** Response returned on creating an email schedule. */
export type ZohoAnalyticsSchedulesAlertsCreateEmailScheduleResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSchedulesAlertsEmailScheduleIdData | null;
};

/** JSONObject that holds the ID of the email schedule. */
export type ZohoAnalyticsSchedulesAlertsEmailScheduleIdData = {
	/** ID of the email schedule. */
	scheduleId?: string | null;
};

/** JSONObject with the details of an email schedule. */
export type ZohoAnalyticsSchedulesAlertsEmailScheduleSummary = {
	/** ID of the email schedule. */
	scheduleId?: string | null;
	/** Name of the email schedule. */
	scheduleName?: string | null;
	/** The frequency and the time at which the schedule runs, in a readable form. */
	schedulePeriod?: string | null;
	/** The number of schedules consumed from the organization's quota by this schedule. */
	schedulesConsumed?: number | null;
	/** Denotes whether the schedule is currently active. */
	isEnabled?: boolean | null;
	/** Email address of the user who created the schedule. */
	createdBy?: string | null;
	views?: ZohoAnalyticsSchedulesAlertsScheduleViews | null;
	/** Replaces views when the schedule targets a tabbed dashboard — it then lists the delivered tab IDs instead. Exactly one of views or selectedTabs is present per entry, never both. */
	selectedTabs?: Array<string> | null;
};

/** JSONArray of the email schedules available in the workspace. */
export type ZohoAnalyticsSchedulesAlertsEmailSchedules =
	Array<ZohoAnalyticsSchedulesAlertsEmailScheduleSummary>;

export type ZohoAnalyticsSchedulesAlertsGetAlertConfigurationResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** "Get alert configuration" for this API. */
	summary?: string | null;
	/** The alert configuration. It does not repeat the alert id - you already supplied it in the URL. */
	data?: {
		/** Alert name. Always present. */
		alertName?: string | null;
		/** data, subTotal or grandTotal. Always present. An anomaly alert reports data. */
		summaryType?: string | null;
		/** true when the alert's rules are anomaly rules. Always present. Read-only - it is derived from rules[], and a value sent on write is ignored. */
		isAnomaly?: boolean | null;
		/** viewColumnIndex of the row axis of a Pivot / Summary alert. Conditional - omitted when the alert has no row axis, and also omitted when the stored column no longer exists in the view. */
		rowAxis?: string | null;
		/** viewColumnIndex of the column axis, same conditions as rowAxis. */
		columnAxis?: string | null;
		/** The boolean expression combining the rules, e.g. "(1 AND 2)". Always present; "" when the stored value is null. It is emitted verbatim from storage, so an alert created outside the V2 API can carry an expression that references more rules than exist - validate it against rules.length before… */
		conditionExpression?: string | null;
		/** true when the alert notifies only on a state change. Always present. */
		notifyOnChange?: boolean | null;
		/** The schedule, normalised into write shape: array-valued weekDays / monthDays / months, an explicit 1-based interval, and skipWeekends present only for hourly and daily. Always present, but {} for an alert with no stored schedule. */
		scheduleDetails?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** E-mail channel. Conditional - present only when configured. Within it, emailIds and groupIds are themselves omitted when empty, and attachmentType is omitted when no report is attached. */
		email?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** In-app (WMS) channel. Conditional. */
		notification?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** Slack channel - url, messageType, plus subject / message or payload. Conditional. */
		slack?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** Microsoft Teams channel, same shape as slack. Conditional. */
		msteams?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** Webhook channel - url, method, body, params, headers. Conditional. params and headers are omitted when empty. */
		webhook?: Record<string, ZohoAnalyticsJsonValue> | null;
		/** Zoho Flow workflows mapped to this alert. Conditional - omitted when none are mapped. */
		workflows?: Array<string> | null;
		/** Zoho Flow actions mapped to this alert. Conditional - omitted when none are mapped. */
		actionsByFlow?: Array<string> | null;
		/** The alert's rules in rules[] shape. Always present. Column references come back as viewColumnIndex, threshold references as display names ("T1"), and date values re-normalised to yyyy-MM-dd HH:mm:ss. Anomaly rules carry an anomaly object and no viewColumnIndex. */
		rules?: Array<string> | null;
	} | null;
	/** workflows */
	workflows?: {
		/** Workflow id. This is the only field Update Alert reads back. */
		id?: string | null;
		/** Workflow name; "" when the workflow has none. Display only - it is not validated on write. */
		name?: string | null;
		/** true when the workflow is active. Display only. */
		enabled?: boolean | null;
	} | null;
	/** actionsByFlow */
	actionsByFlow?: {
		/** Flow action configuration id. A genuine JSON number, unlike every other id in this family - and Update Alert requires it back as a string, so this one field does not round-trip unedited. */
		actionConfigId?: number | null;
		/** Flow action name. */
		actionConfigName?: string | null;
		/** Id of the connection the action uses. Also a JSON number, with the same conversion caveat. */
		connectionId?: number | null;
	} | null;
};

export type ZohoAnalyticsSchedulesAlertsGetAlertEventsResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** "Get alert events" for this API. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** One entry per evaluation inside the requested window, oldest first (ascending alertTime). Always present; [] when nothing matched - still HTTP 200. */
		alertEvents?: Array<string> | null;
		/** Pagination block. Always present - this API always paginates, even when the caller sends no pagination attributes. */
		pageDetails?: Record<string, ZohoAnalyticsJsonValue> | null;
	} | null;
	/** alertEvents */
	alertEvents?: {
		/** When the evaluation happened, as epoch milliseconds in a string ("1779226560981") - deliberately unformatted so the caller can render it in its own locale and time zone. Conditional: omitted on the rare feed row with no stored timestamp. */
		alertTime?: string | null;
		/** Outcome as a stable enum: triggered, notTriggered or error. Always present. Unlike lastRunStatus of the listing APIs this value is not localised and is safe to switch on. Any unrecognised stored code is reported as notTriggered. */
		status?: string | null;
		/** Description of the failure. Conditional - present only when a message was recorded, which in practice means status is error. */
		message?: string | null;
		/** Symbolic error name of the failure, e.g. INCOMPATIBLE_DATE_VALUE. Conditional - present only when status is error. Note it is a name, not one of the numeric codes used by the Error Codes tables. */
		errorCode?: string | null;
	} | null;
	/** pageDetails */
	pageDetails?: {
		/** The page that was served, 1-based. Native JSON number. */
		pageNo?: number | null;
		/** The effective page size, already clamped to the 100-record maximum. Compare it against what you requested. */
		recordsPerPage?: number | null;
		/** true when more records match the filters. Re-issue with pageNo + 1; do not infer the end of the data from a short page. */
		hasNextPage?: boolean | null;
	} | null;
};

export type ZohoAnalyticsSchedulesAlertsGetAlertsInViewResponse = {
	/** "Get alerts in view" for this API. */
	summary?: string | null;
	/** data */
	data?: {
		/** Restricted to the alerts of the requested <view-id>, so every entry carries the same viewId and viewName. Always present; [] when that view has no alerts. */
		alerts?: Array<string> | null;
	} | null;
};

export type ZohoAnalyticsSchedulesAlertsGetAlertsInWorkspaceResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** Localised operation summary - "Get alerts in workspace" for this API. Never branch on it. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** One entry per alert in the workspace. Always present; [] when the workspace has no alerts. Alerts on every supported view type (Chart / Pivot / Summary) are included. */
		alerts?: Array<string> | null;
	} | null;
	/** alerts */
	alerts?: {
		/** Alert id, numeric but serialised as a string. This is the <alert-id> for the six alert-id-addressed APIs and for the alertIds arrays. */
		id?: string | null;
		/** Alert name, as set by alertName. */
		name?: string | null;
		/** Id of the view the alert watches. Fixed for the life of the alert. */
		viewId?: string | null;
		/** Display name of that view. */
		viewName?: string | null;
		/** true when the alert is live, false when it is paused. Native JSON boolean. Toggled by Change Alert Status. */
		enabled?: boolean | null;
		/** Creation time as an ISO-8601 offset timestamp (2026-03-12T10:15:22+05:30), rendered in the caller's profile time zone - not in the alert's scheduleDetails.timeZone. */
		createdTime?: string | null;
		/** Display name of the user who created the alert. */
		createdByName?: string | null;
		/** E-mail address of that user, resolved from the owner ZUID. Empty string when the lookup fails - enrichment failures never break this response. */
		createdBy?: string | null;
		/** Last modification time, same format as createdTime. */
		lastModifiedTime?: string | null;
		/** Display name of the user who last modified the alert. */
		lastModifiedByName?: string | null;
		/** E-mail address of that user, same fallback as createdBy. */
		lastModifiedBy?: string | null;
		/** When a notification was last sent. Empty string when the alert has never notified anyone. */
		lastAlertSentTime?: string | null;
		/** When the alert was last evaluated, whether or not it notified. Empty string when it has never run. */
		lastRunTime?: string | null;
		/** Outcome of that last evaluation as a localised label - "Condition met" or "Condition unmet". Empty string when the alert has never run. Do not switch on this value; use status from Get Alert Events, which is a stable enum. */
		lastRunStatus?: string | null;
		/** Next scheduled evaluation, same format as createdTime. Empty string when the alert is paused or has no active schedule. */
		nextScheduleTime?: string | null;
	} | null;
};

/** Response returned on fetching the email schedules of a workspace. */
export type ZohoAnalyticsSchedulesAlertsGetEmailSchedulesResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSchedulesAlertsGetEmailSchedulesResponseData | null;
};

/** JSONObject that holds the email schedules available in the workspace. */
export type ZohoAnalyticsSchedulesAlertsGetEmailSchedulesResponseData = {
	emailSchedules?: ZohoAnalyticsSchedulesAlertsEmailSchedules | null;
};

export type ZohoAnalyticsSchedulesAlertsGetViewMetadataForAlertResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** "Get view metadata for alert" for this API. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** View type token - AnalysisView, Pivot or SummaryView. These are the internal type names, not the UI labels ("Chart View", "Pivot View", "Summary View"). Any other type is refused with 8245 before this response is built. */
		viewType?: string | null;
		/** One entry per column of the view that can take part in an alert. Always present. */
		viewColumns?: Array<string> | null;
		/** Anomaly definitions configured on the view. Always present; [] when the view has none, in which case anomaly alerts cannot be created on it. */
		anomalies?: Array<string> | null;
		/** Operators legal for an anomaly rule on this view - a view-level property, not a per-column one. Derived from the X axis: a YEAR bucket yields the yearly tokens, ABSMONTH the monthly ones, DATE / TIMESTAMP the full day-level set. ["sinceLastAlert"] when the view has anomalies but no date-bucketed… */
		allowedAnomalyOperators?: Array<string> | null;
	} | null;
	/** viewColumns */
	viewColumns?: {
		/** The positional index identifying this column in a write request (rules[].viewColumnIndex, rowAxis, columnAxis, and values[0] for type: "column"). The only column identifier the Alert APIs accept - see The viewColumnIndex Contract. */
		viewColumnIndex?: string | null;
		/** Axis the column occupies in the view - X, Y, and so on. */
		axis?: string | null;
		/** Axis role - XAXIS, YAXIS, COLOR, TOOLTIP, … */
		axisType?: string | null;
		/** Display name of the column as the report shows it. Use this for a user-facing column picker. */
		axisDisplayName?: string | null;
		/** Aggregation or date bucket applied to the column - SUM, GROUP, YEAR, ABSQUARTER, ABSMONTH, ABSWEEK, DATE, TIMESTAMP, MEACATEGORY, GEO, … It is what decides the date-bucket operators and, for the view's X axis, the contents of allowedAnomalyOperators. */
		operation?: string | null;
		/** The column's original data type - PLAIN, NUMBER, DATE, TIMESTAMP, … Informative only: the operator catalogue is computed server-side from fields that are not all exposed here, so never derive operators from dataType yourself. */
		dataType?: string | null;
		/** Id of the view (or of the underlying table, for a base-layer column) the column belongs to. */
		viewId?: string | null;
		/** Id of the backing formula when the column is a formula column; empty string otherwise. */
		formulaId?: string | null;
		/** Geo role of the column. Conditional - present only for geo columns. Role 1 (geometry) narrows allowedOperators to isn / notisn. */
		geoRole?: number | null;
		/** Chart threshold display names configured on this column, sorted by their internal property order (T1, T2, …). [] when the column has none. A value from this array is what a type: "threshold" rule puts in values[0]. An empty array is also the reason threshold is absent from allowedRuleTypes. */
		thresholds?: Array<string> | null;
		/** Every rules[].operator token legal for this column, already narrowed by its data type, aggregation and geo role. Treat it as the authoritative allow-list - an operator outside it fails with 8119. Token meanings: Appendix E. */
		allowedOperators?: Array<string> | null;
		/** Which rules[].type values this column supports: constant always; column only when the view has at least two NUMBER columns and this column is one of them; threshold only when thresholds is non-empty. A type outside this list fails with 8119. */
		allowedRuleTypes?: Array<string> | null;
	} | null;
	/** anomalies */
	anomalies?: {
		/** The column the anomaly is defined on. Conditional - omitted when the underlying column reference cannot be resolved to an index. */
		viewColumnIndex?: string | null;
		/** The name to send as rules[].anomaly.name. Must match exactly, otherwise 32000042. */
		anomalyName?: string | null;
	} | null;
};

/** JSONArray of the IDs of the views shared by the schedule. */
export type ZohoAnalyticsSchedulesAlertsScheduleViews = Array<string>;

/** Response returned on updating an email schedule. */
export type ZohoAnalyticsSchedulesAlertsUpdateEmailScheduleResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSchedulesAlertsEmailScheduleIdData | null;
};

/** Response returned by the Create Private URL API. */
export type ZohoAnalyticsSharePublishCreatePrivateUrlResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishPrivateUrlData | null;
};

/** JSONObject that holds the ID and the URL of the slideshow that has been created. */
export type ZohoAnalyticsSharePublishCreateSlideshowData = {
	/** ID of the slideshow that has been created. */
	slideId?: string | null;
	/** URL through which the slideshow can be accessed. */
	slideUrl?: string | null;
};

/** Response returned by the Create Slideshow API. */
export type ZohoAnalyticsSharePublishCreateSlideshowResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishCreateSlideshowData | null;
};

/** JSONObject that holds the embed URL generated for the view. */
export type ZohoAnalyticsSharePublishGetEmbedUrlData = {
	/** Short-lived URL through which the view can be embedded. It stops resolving once the validity period elapses. */
	embedUrl?: string | null;
};

/** Response returned by the Get Embed URL API. */
export type ZohoAnalyticsSharePublishGetEmbedUrlResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishGetEmbedUrlData | null;
};

/** Response returned by the Get Private URL API. */
export type ZohoAnalyticsSharePublishGetPrivateUrlResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishPrivateUrlData | null;
};

/** Response returned by the Get Publish Configurations API. */
export type ZohoAnalyticsSharePublishGetPublishConfigurationsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishPublishConfigurationsData | null;
};

/** Response returned by the Get Shared Details For Views API. */
export type ZohoAnalyticsSharePublishGetSharedDetailsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishSharedDetailsData | null;
};

/** Response returned by the Get Slideshow Details API. */
export type ZohoAnalyticsSharePublishGetSlideshowDetailsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishSlideshowDetailsData | null;
};

/** Response returned by the Get Slideshow URL API. */
export type ZohoAnalyticsSharePublishGetSlideshowUrlResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishSlideUrlData | null;
};

/** Response returned by the Get Slideshows API. */
export type ZohoAnalyticsSharePublishGetSlideshowsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishSlideshowsData | null;
};

/** JSONObject that holds the permissions of the requesting user on the specified view. */
export type ZohoAnalyticsSharePublishGetUserPermissionsData = {
	permissions?: ZohoAnalyticsSharePublishViewPermissions | null;
};

/** Response returned by the Get User Permissions API. */
export type ZohoAnalyticsSharePublishGetUserPermissionsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishGetUserPermissionsData | null;
};

/** Response returned by the Get Workspace Shared Details API. */
export type ZohoAnalyticsSharePublishGetWorkspaceSharedDetailsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishWorkspaceShareData | null;
};

/** JSONObject that holds the views shared with a group, along with the details of that group. */
export type ZohoAnalyticsSharePublishGroupShareInfo = {
	/** ID of the group the views are shared with. */
	groupId?: string | null;
	/** Name of the group. */
	groupName?: string | null;
	/** Description of the group. */
	groupDesc?: string | null;
	/** JSONArray containing the email addresses of the members of the group. */
	groupMembers?: Array<string> | null;
	/** JSONArray containing the views shared, along with the permissions granted on each of them. */
	views?: Array<ZohoAnalyticsSharePublishShareViewObject> | null;
};

/** JSONObject that holds the public URL generated for the view. */
export type ZohoAnalyticsSharePublishMakeViewsPublicData = {
	/** URL through which the published view can be accessed. */
	publicUrl?: string | null;
};

/** Response returned by the Make Views Public API. */
export type ZohoAnalyticsSharePublishMakeViewsPublicResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Short summary of the action performed. */
	summary?: string | null;
	data?: ZohoAnalyticsSharePublishMakeViewsPublicData | null;
};

/** JSONObject that holds the current private link configuration of the view. */
export type ZohoAnalyticsSharePublishPrivateLinkConfig = {
	/** Indicates whether a private link is currently enabled for the view. */
	isPrivate?: boolean | null;
	/** Indicates whether the validity period set on the private link has elapsed. */
	isExpired?: boolean | null;
	/** Password protecting the private link. A value of -1 indicates that no password is set. */
	password?: string | null;
	/** Date on which the private link expires, in yyyy-MM-dd format. A value of -1 indicates that no validity period is set. */
	expiryDate?: string | null;
};

/** JSONObject that holds the views shared through a private link in the workspace. */
export type ZohoAnalyticsSharePublishPrivateLinkShareInfo = {
	/** Placeholder identifier used for private link access. */
	emailId?: string | null;
	/** JSONArray containing the views shared, along with the permissions granted on each of them. */
	views?: Array<ZohoAnalyticsSharePublishShareViewObject> | null;
};

/** JSONObject that holds the private URL of the view. */
export type ZohoAnalyticsSharePublishPrivateUrlData = {
	/** URL through which the view can be accessed privately. The trailing segment is the private key. */
	privateUrl?: string | null;
};

/** JSONObject that holds the views published publicly in the workspace. */
export type ZohoAnalyticsSharePublishPublicShareInfo = {
	/** Placeholder identifier used for public access. */
	emailId?: string | null;
	/** JSONArray containing the views shared, along with the permissions granted on each of them. */
	views?: Array<ZohoAnalyticsSharePublishShareViewObject> | null;
};

/** JSONObject that holds the current public access configuration of the view. */
export type ZohoAnalyticsSharePublishPublicViewConfig = {
	/** Level of public access currently in effect for the view. - **1** - Public on the web. - **2** - Everyone in the Zoho Analytics Organization. - **3** - Everyone in the Zoho Business Organization. */
	publicPermLevel?: number | null;
	/** Indicates whether the workspace is listed in the Zoho Analytics public workspaces page. */
	isListed?: boolean | null;
	/** Indicates whether the view can be published to everyone in the Zoho Analytics organization. */
	isOrgPublicAllowed?: boolean | null;
	/** Name of the Zoho Analytics organization that owns the view. */
	orgName?: string | null;
	/** Indicates whether the view can be published to everyone in the Zoho business organization. */
	isBussOrgPublicAllowed?: boolean | null;
	/** Name of the Zoho business organization that owns the view. */
	businessOrgName?: string | null;
};

/** JSONObject that holds the current rendering configuration applied when the view is accessed through a published URL. */
export type ZohoAnalyticsSharePublishPublishConfig = {
	/** Indicates whether the view name is displayed in the embedded mode. */
	includeTitle?: boolean | null;
	/** Indicates whether the view description is displayed in the embedded mode. */
	includeDesc?: boolean | null;
	/** Indicates whether the toolbar is included in the embedded mode. */
	includeToolBar?: boolean | null;
	/** Indicates whether the social widgets are included in the slide. */
	includeSocialWidgets?: boolean | null;
	/** Indicates whether the search box is included in the table. */
	includeSearchBox?: boolean | null;
	/** Indicates whether the data type symbol is included in the table column. */
	includeDatatypeSymbol?: boolean | null;
	/** Indicates whether the show or hide columns option is available in the embedded mode. */
	includeShowHideOption?: boolean | null;
	/** Indicates whether the chart is rendered in the interactive mode. */
	isInteractive?: boolean | null;
	/** Position at which the chart legend is displayed. */
	legendPosition?: string | null;
	/** Screen width in pixels. */
	width?: number | null;
	/** Screen height in pixels. */
	height?: number | null;
	/** Interval, in minutes, after which the view is refreshed automatically. A value of -1 indicates that the automatic refresh is disabled. */
	autoRefresh?: number | null;
	/** Filter criteria applied to the view when it is accessed through the published URL. Empty when no criteria is applied. */
	URLCriteria?: string | null;
	/** Indicates whether the Ask Zia bot is included. */
	includeAskZia?: boolean | null;
};

/** JSONObject that holds the publish configurations of the view, grouped by the mode they apply to. */
export type ZohoAnalyticsSharePublishPublishConfigurationsData = {
	publicViewConfig?: ZohoAnalyticsSharePublishPublicViewConfig | null;
	privateLinkConfig?: ZohoAnalyticsSharePublishPrivateLinkConfig | null;
	publishConfig?: ZohoAnalyticsSharePublishPublishConfig | null;
};

/** JSONObject that holds a shared view along with the permissions granted on it. */
export type ZohoAnalyticsSharePublishShareViewObject = {
	/** ID of the shared view. */
	viewId?: string | null;
	/** Name of the shared view. */
	viewName?: string | null;
	/** Email address of the user who shared the view. */
	sharedBy?: string | null;
	permissions?: ZohoAnalyticsSharePublishViewPermissions | null;
};

/** JSONObject that holds all the sharing entries of a single view. */
export type ZohoAnalyticsSharePublishSharedDetail = {
	/** ID of the view whose shared details are returned. */
	viewId?: string | null;
	/** JSONArray containing one entry for every user or group the view is shared to. */
	shareInfo?: Array<ZohoAnalyticsSharePublishSharedInfo> | null;
};

/** JSONObject that holds the shared details of the requested views. */
export type ZohoAnalyticsSharePublishSharedDetailsData = {
	/** JSONArray containing one entry for every view whose shared details are returned. */
	sharedDetails?: Array<ZohoAnalyticsSharePublishSharedDetail> | null;
};

/** JSONObject that holds one sharing entry of a view - the user or group it is shared to, and the permissions and restrictions applied on it. */
export type ZohoAnalyticsSharePublishSharedInfo = {
	/** Email address of the user, or name of the group, the view is shared to. */
	sharedTo?: string | null;
	/** Email address of the user who shared the view. */
	sharedBy?: string | null;
	/** Zoho user ID of the user the view is shared to. */
	sharedToZuId?: string | null;
	/** Compact string representation of the permissions granted on the view. */
	permissionString?: string | null;
	permissions?: ZohoAnalyticsSharePublishViewPermissions | null;
	/** Filter criteria applied on the view while sharing. Empty when no criteria is applied. */
	criteria?: string | null;
	/** Indicates whether the filter criteria of the parent tables is also taken into account. Returned as a string value of true or false. */
	inheritParentFilterCriteria?: string | null;
	/** Indicates whether the filter criteria applied on the view has become invalid, for example because a referenced column no longer exists. */
	isInvalidCriteria?: boolean | null;
	/** JSONArray containing the names of the columns the share option is limited to. Empty when the whole view is shared. */
	sharedColumns?: Array<string> | null;
	/** JSONArray containing the names of the columns the view underlying data option is limited to. */
	vudColumns?: Array<string> | null;
	/** JSONArray containing the names of the columns the drill down option is limited to. */
	drillColumns?: Array<string> | null;
	/** Indicates whether this entry is a share to a group rather than to an individual user. */
	isGroupShare?: boolean | null;
	/** Level of public access granted on the view. Applicable only when the view is published publicly. - **1** - Public on the web. - **2** - Everyone in the Zoho Analytics Organization. - **3** - Everyone in the Zoho Business Organization. */
	publicPermLevel?: number | null;
	/** Indicates whether the user the view is shared to is a read-only user of the organization. */
	isROUser?: boolean | null;
	/** Group ID of the recipient. Present only for group shares (isGroupShare: true). */
	sharedToGroupId?: string | null;
};

/** JSONObject that holds the full details of a slideshow, including the views it contains. */
export type ZohoAnalyticsSharePublishSlideInfo = {
	/** ID of the slideshow. */
	slideId?: string | null;
	/** Key that authorises access to the slideshow URL. It changes whenever the slide key is regenerated. */
	slideKey?: string | null;
	/** Name of the slideshow. */
	slideName?: string | null;
	/** Indicates how the slideshow can be accessed. - **0** - Access with login. - **1** - Access without login. - **2** - Sort. */
	accessType?: number | null;
	viewIds?: ZohoAnalyticsSharePublishSlideViewIds | null;
};

/** JSONObject that holds the URL of the slideshow. The rendering options sent in the config are carried in the query string of the URL. */
export type ZohoAnalyticsSharePublishSlideUrlData = {
	/** URL through which the slideshow can be accessed. */
	slideUrl?: string | null;
};

/** JSONArray containing the IDs of the views to be included in the slideshow. */
export type ZohoAnalyticsSharePublishSlideViewIds = Array<string>;

/** JSONObject that holds the details of the requested slideshow. */
export type ZohoAnalyticsSharePublishSlideshowDetailsData = {
	slideInfo?: ZohoAnalyticsSharePublishSlideInfo | null;
};

/** JSONObject that holds the basic details of a slideshow in the workspace. */
export type ZohoAnalyticsSharePublishSlideshowSummary = {
	/** Name of the slideshow. */
	slideName?: string | null;
	/** ID of the slideshow. */
	slideId?: string | null;
	/** Indicates how the slideshow can be accessed. - **0** - Access with login. - **1** - Access without login. - **2** - Sort. */
	accessType?: number | null;
};

/** JSONObject that holds the slideshows available in the workspace. */
export type ZohoAnalyticsSharePublishSlideshowsData = {
	/** JSONArray containing one entry for every slideshow in the workspace. */
	slideshows?: Array<ZohoAnalyticsSharePublishSlideshowSummary> | null;
};

/** JSONObject that holds the views shared directly with an individual user. */
export type ZohoAnalyticsSharePublishUserShareInfo = {
	/** Email address of the user the views are shared with. */
	emailId?: string | null;
	/** JSONArray containing the views shared, along with the permissions granted on each of them. */
	views?: Array<ZohoAnalyticsSharePublishShareViewObject> | null;
};

/** JSONObject that holds the effective permissions on a view. Each key is a permission and its value indicates whether that permission is in effect. */
export type ZohoAnalyticsSharePublishViewPermissions = {
	/** Indicates whether the view can be accessed. */
	read?: boolean | null;
	/** Indicates whether the view data can be exported. */
	export?: boolean | null;
	/** Indicates whether the underlying data of the view can be viewed. */
	vud?: boolean | null;
	/** Indicates whether a row can be added to the table. */
	addRow?: boolean | null;
	/** Indicates whether a row in the table can be updated. */
	updateRow?: boolean | null;
	/** Indicates whether a row in the table can be deleted. */
	deleteRow?: boolean | null;
	/** Indicates whether all the rows in the table can be deleted. */
	deleteAllRows?: boolean | null;
	/** Indicates whether data can be imported into the table using the APPEND option. */
	importAppend?: boolean | null;
	/** Indicates whether data can be imported into the table using the UPDATEADD option. */
	importAddOrUpdate?: boolean | null;
	/** Indicates whether data can be imported into the table using the TRUNCATEADD option. */
	importDeleteAllAdd?: boolean | null;
	/** Indicates whether data can be imported into the table using the DELETEUPDATEADD option. */
	importDeleteUpdateAdd?: boolean | null;
	/** Indicates whether drill down is allowed in a chart. */
	drillDown?: boolean | null;
	/** Indicates whether the view can be shared with other users. */
	share?: boolean | null;
	/** Indicates whether commenting is allowed in the view. */
	discussion?: boolean | null;
	/** Indicates whether the insights generated for the view can be accessed. */
	insight?: boolean | null;
	/** Indicates whether drill through to the linked view is allowed. */
	drillThrough?: boolean | null;
	/** Indicates whether the presets created by the administrator can be accessed. */
	accessAdminPresets?: boolean | null;
	/** Indicates whether new presets can be created on the view. */
	createPreset?: boolean | null;
};

/** JSONObject that holds the sharing details of the workspace, grouped by the way the views are shared. */
export type ZohoAnalyticsSharePublishWorkspaceShareData = {
	/** JSONArray containing one entry for every user the views are shared with directly. */
	userShareInfo?: Array<ZohoAnalyticsSharePublishUserShareInfo> | null;
	/** JSONArray containing one entry for every group the views are shared with. */
	groupShareInfo?: Array<ZohoAnalyticsSharePublishGroupShareInfo> | null;
	publicShareInfo?: ZohoAnalyticsSharePublishPublicShareInfo | null;
	privateLinkShareInfo?: ZohoAnalyticsSharePublishPrivateLinkShareInfo | null;
};

/** Response returned by the Create Custom Role API. */
export type ZohoAnalyticsUserGroupsCreateCustomRoleResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	/** Holds the response data of the API. */
	data?: {
		/** ID of the newly created role, returned as a string. This is the only place it is returned on creation. It becomes the role-id path parameter of the Update Custom Role and Delete Custom Role APIs. */
		roleId?: string | null;
	} | null;
};

/** Response returned by the Create Group API. Only the identifier of the new group is returned - use the Get Group Details API to retrieve the full group record. */
export type ZohoAnalyticsUserGroupsCreateGroupResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	/** Holds the response data of the API. */
	data?: {
		/** Unique identifier of the newly created group. This value is used as the group-id path parameter in the subsequent group APIs. */
		groupId?: string | null;
	} | null;
};

/** A custom role and its complete permission definition, as returned by the Get Custom Roles API. */
export type ZohoAnalyticsUserGroupsCustomRole = {
	/** Unique identifier of the role, returned as a string. This is the role-id path parameter of the Update Custom Role and Delete Custom Role APIs. */
	roleId?: string | null;
	/** Display name of the role, unique across the organization. */
	roleName?: string | null;
	/** Access level of the role, which decides the kinds of view the role can reach and which permission groups may be enabled. */
	accessType?: string | null;
	permissions?: ZohoAnalyticsUserGroupsCustomRolePermissionsResponse | null;
};

/** Creation permissions of a custom role as returned by the Get Custom Roles API. Every flag is present. */
export type ZohoAnalyticsUserGroupsCustomRoleCreatePermissionsResponse = {
	/** Allows creating folders. Available at every accessType. */
	createFolder?: boolean | null;
	/** Allows creating tables and importing data into new ones. Requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7575. */
	createTable?: boolean | null;
	/** Allows creating query tables. Requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7575. */
	createQueryTable?: boolean | null;
	/** Allows creating formula columns. Requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7575. */
	createFormula?: boolean | null;
};

/** Permissions related to adding, changing and importing rows. Every flag in this group requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7573. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRoleDataPermissions = {
	/** Allows adding rows to a table. */
	addRow?: boolean | null;
	/** Allows changing existing rows. */
	modifyRow?: boolean | null;
	/** Allows deleting rows. Also confers the bulk delete-all-rows capability. */
	deleteRow?: boolean | null;
	/** Allows importing data in append mode. */
	importAppend?: boolean | null;
	/** Allows importing data in add-or-update mode. */
	importAddOrUpdate?: boolean | null;
	/** Allows importing data in delete-all-and-add mode. */
	importDeleteAllAdd?: boolean | null;
	/** Allows importing data in delete-update-and-add mode. */
	importDeleteUpdateAdd?: boolean | null;
	/** Allows managing scheduled data deletion. Requires every other flag in this group to be true as well, otherwise error 7577. */
	dataArchives?: boolean | null;
};

/** Permissions related to viewing and managing the datasource behind a table. Every flag in this group requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7584. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRoleDatasourcePermissions = {
	/** Allows seeing the datasource behind a table. Required by every other flag in this group, otherwise error 7586. */
	viewDatasource?: boolean | null;
	/** Allows changing datasource connection details. Requires viewDatasource. */
	editDatasource?: boolean | null;
	/** Allows triggering a data sync. Requires viewDatasource. */
	syncData?: boolean | null;
	/** Allows building new tables from an existing datasource. Requires viewDatasource and createPermissions.createTable, otherwise error 7585. */
	useDatasource?: boolean | null;
	/** Allows removing a datasource. Requires viewDatasource. */
	removeDatasource?: boolean | null;
};

/** Permissions related to changing the design of a view. Requires accessType ALL_DATA_REPORTS_AND_DASHBOARDS, otherwise error 7574. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRoleDesignPermissions = {
	/** Allows changing the design of a view - formatting, layout and structure. Additionally requires sharePermissions.accessAdminPresets and sharePermissions.createPreset to be true, otherwise error 7578. */
	designModify?: boolean | null;
};

/** Permissions related to viewing and exploring a view. Available at every accessType. An omitted flag is treated as false, except that read is mandatory. */
export type ZohoAnalyticsUserGroupsCustomRoleInteractionPermissions = {
	/** Allows viewing the shared item. Must always be true - a missing or false value fails with error 7579 before any other rule is evaluated. */
	read?: boolean | null;
	/** Allows viewing the underlying data of a report. */
	vud?: boolean | null;
	/** Allows drilling down within a report. */
	drillDown?: boolean | null;
	/** Allows drilling through to a linked report. */
	drillThrough?: boolean | null;
	/** Allows running drill actions. */
	drillActions?: boolean | null;
	/** Allows using the AI and insight features on a view. */
	insight?: boolean | null;
};

/** Complete permission definition of a custom role, in seven groups. Every group and every flag is always present in the response, including the ones set to false. */
export type ZohoAnalyticsUserGroupsCustomRolePermissionsResponse = {
	createPermissions?: ZohoAnalyticsUserGroupsCustomRoleCreatePermissionsResponse | null;
	dataPermissions?: ZohoAnalyticsUserGroupsCustomRoleDataPermissions | null;
	designPermissions?: ZohoAnalyticsUserGroupsCustomRoleDesignPermissions | null;
	interactionPermissions?: ZohoAnalyticsUserGroupsCustomRoleInteractionPermissions | null;
	sharePermissions?: ZohoAnalyticsUserGroupsCustomRoleSharePermissions | null;
	publishPermissions?: ZohoAnalyticsUserGroupsCustomRolePublishPermissions | null;
	datasourcePermissions?: ZohoAnalyticsUserGroupsCustomRoleDatasourcePermissions | null;
};

/** Permissions related to exporting, email schedules, data alerts, slideshows and public views. Every flag except manageDataAlerts and allDataAlertsAccess is available at every accessType; those two need ALL_REPORTS_AND_DASHBOARDS or higher, otherwise error 7576. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRolePublishPermissions = {
	/** Allows exporting view data. Required when manageEmailSchedules is enabled. */
	export?: boolean | null;
	/** Allows creating and editing email schedules. Requires export to be true, otherwise error 7559. */
	manageEmailSchedules?: boolean | null;
	/** Widens manageEmailSchedules from the schedules the user created to every email schedule. Has no effect unless manageEmailSchedules is true. */
	allEmailSchedulesAccess?: boolean | null;
	/** Allows creating and editing data alerts. Requires accessType ALL_REPORTS_AND_DASHBOARDS or higher, otherwise error 7576. */
	manageDataAlerts?: boolean | null;
	/** Widens manageDataAlerts from the alerts the user created to every data alert. Has no effect unless manageDataAlerts is true. Requires accessType ALL_REPORTS_AND_DASHBOARDS or higher. */
	allDataAlertsAccess?: boolean | null;
	/** Allows creating slideshows from dashboards. */
	createSlideshow?: boolean | null;
	/** Allows making a view publicly accessible. */
	publicViews?: boolean | null;
};

/** Permissions related to re-sharing, discussions, private links and presets. Available at every accessType. An omitted flag is treated as false. */
export type ZohoAnalyticsUserGroupsCustomRoleSharePermissions = {
	/** Allows re-sharing a view with other users. */
	share?: boolean | null;
	/** Allows taking part in view discussions and comments. */
	discussion?: boolean | null;
	/** Allows generating private links for a view. */
	privateLinks?: boolean | null;
	/** Allows viewing presets created by the workspace administrator. Required, together with createPreset, when designModify is enabled. */
	accessAdminPresets?: boolean | null;
	/** Allows creating personal filter and column presets. Required, together with accessAdminPresets, when designModify is enabled. */
	createPreset?: boolean | null;
};

/** Response returned by the Get Custom Roles API. */
export type ZohoAnalyticsUserGroupsGetCustomRolesResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	/** Holds the response data of the API. */
	data?: {
		/** Every custom role defined in the organization, each with its complete permission definition. Empty when no custom role has been defined. */
		roles?: Array<ZohoAnalyticsUserGroupsCustomRole> | null;
	} | null;
};

/** Response returned by the Get Group Details API. Unlike the Get Group List API, which returns `groups` as an array, this API returns `groups` as a single object. */
export type ZohoAnalyticsUserGroupsGetGroupDetailsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	/** Holds the response data of the API. */
	data?: {
		groups?: ZohoAnalyticsUserGroupsGroup | null;
	} | null;
};

/** Response returned by the Get Group List API. */
export type ZohoAnalyticsUserGroupsGetGroupsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	/** Holds the response data of the API. */
	data?: {
		groups?: ZohoAnalyticsUserGroupsGroups | null;
	} | null;
};

/** Response returned by the Get Org Admins API. */
export type ZohoAnalyticsUserGroupsGetOrgAdminsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	/** Holds the response data of the API. */
	data?: {
		orgAdmins?: ZohoAnalyticsUserGroupsOrgAdmins | null;
	} | null;
};

/** Response returned by the Get Users API. */
export type ZohoAnalyticsUserGroupsGetUsersResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	/** Holds the response data of the API. */
	data?: {
		users?: ZohoAnalyticsUserGroupsOrgUsers | null;
	} | null;
};

/** Response returned by the Get Workspace Admins API. */
export type ZohoAnalyticsUserGroupsGetWorkspaceAdminsResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	/** Holds the response data of the API. */
	data?: {
		workspaceAdmins?: ZohoAnalyticsUserGroupsWorkspaceAdmins | null;
	} | null;
};

/** Response returned by the Get Workspace Users API. */
export type ZohoAnalyticsUserGroupsGetWorkspaceUsersResponse = {
	/** Status of the API request. */
	status?: string | null;
	/** Summary of the action performed. */
	summary?: string | null;
	/** Holds the response data of the API. */
	data?: {
		users?: ZohoAnalyticsUserGroupsWorkspaceUsers | null;
	} | null;
};

/** Details of a single group defined in the workspace. */
export type ZohoAnalyticsUserGroupsGroup = {
	/** Unique identifier of the group. This value is used as the group-id path parameter in all the group specific APIs. */
	groupId?: string | null;
	/** Display name of the group. It is unique within the workspace. */
	groupName?: string | null;
	/** Description of the group. An empty string is returned when no description has been set. */
	groupDesc?: string | null;
	/** The client portal domain that the group was created for. Present only when the Account Admin of the organization is also a Client Portal Admin, or when the request is made through a custom portal domain URL. */
	domainName?: string | null;
	groupMembers?: ZohoAnalyticsUserGroupsGroupMembers | null;
};

/** JSONArray holding the email addresses of all the current members of the group. An empty array is returned when the group has no members. */
export type ZohoAnalyticsUserGroupsGroupMembers = Array<string>;

/** JSONArray holding all the groups defined in the workspace. An empty array is returned when no group exists. */
export type ZohoAnalyticsUserGroupsGroups = Array<ZohoAnalyticsUserGroupsGroup>;

/** JSONArray holding the email addresses of all users who currently hold the Organization Admin role. An empty array is returned when no Organization Admin is assigned. */
export type ZohoAnalyticsUserGroupsOrgAdmins = Array<string>;

/** Details of a single user in the organization. */
export type ZohoAnalyticsUserGroupsOrgUser = {
	/** Email address of the user. */
	emailId?: string | null;
	/** Denotes whether the user is currently active. A deactivated user continues to be listed with this value set to false. */
	status?: boolean | null;
	/** The current org-level role of the user. */
	role?: string | null;
	/** The client portal domain through which the user was added. Present only when the Account Admin of the organization is also a Client Portal Admin. Users added through the standard organization show the default Zoho Analytics domain, while users added through a custom client portal show that… */
	domainName?: string | null;
};

/** JSONArray holding the list of users who are members of the organization. */
export type ZohoAnalyticsUserGroupsOrgUsers =
	Array<ZohoAnalyticsUserGroupsOrgUser>;

/** The Workspace Admins that belong to a single domain context. */
export type ZohoAnalyticsUserGroupsWorkspaceAdminGroup = {
	adminMembers?: ZohoAnalyticsUserGroupsWorkspaceAdminMembers | null;
	/** The client portal domain that this group of admins belongs to. Present only when the Account Admin of the organization is also a Client Portal Admin. */
	domainName?: string | null;
};

/** JSONArray holding the email addresses of the users who hold the Workspace Admin role in this domain context. */
export type ZohoAnalyticsUserGroupsWorkspaceAdminMembers = Array<string>;

/** JSONArray holding the Workspace Admins of the workspace, grouped by domain context. In a standard organization the array holds a single entry without `domainName`. When the Account Admin is a Client Portal Admin, the array holds one entry per domain context, each carrying its `domainName`. */
export type ZohoAnalyticsUserGroupsWorkspaceAdmins =
	Array<ZohoAnalyticsUserGroupsWorkspaceAdminGroup>;

/** Details of a single user who has access to the workspace. */
export type ZohoAnalyticsUserGroupsWorkspaceUser = {
	/** Email address of the user. */
	emailId?: string | null;
	/** Denotes whether the user can currently access the workspace. A deactivated user continues to be listed with this value set to false. */
	status?: boolean | null;
	/** The workspace-level role of the user. The value is one of `Account Admin`, `Organization Admin`, `Workspace Admin`, `User`, or the exact name of a custom role defined in the organization. */
	role?: string | null;
	/** The client portal domain through which the user was added. Present only when the Account Admin of the organization is also a Client Portal Admin. */
	domainName?: string | null;
};

/** JSONArray holding all the users who have access to the workspace. */
export type ZohoAnalyticsUserGroupsWorkspaceUsers =
	Array<ZohoAnalyticsUserGroupsWorkspaceUser>;

/** Response returned by the Auto Analyse View and Auto Analyse Column APIs. */
export type ZohoAnalyticsViewsManagementAutoAnalyseResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the outcome of the analysis. */
	data?: {
		/** Message describing the outcome of the analysis, such as Reports generated successfully. */
		status?: string | null;
	} | null;
};

/** Mapping between a view in the source workspace and the view newly created for it in the destination workspace. */
export type ZohoAnalyticsViewsManagementCopiedView = {
	/** ID of the view in the source workspace. */
	sourceViewId?: string | null;
	/** ID of the view newly created in the destination workspace. Use this ID to reference the copy going forward. */
	destViewId?: string | null;
};

/** JSONArray holding one entry per view that was copied successfully. Views that failed are absent from the array, and the array is empty when no view was copied. */
export type ZohoAnalyticsViewsManagementCopiedViews =
	Array<ZohoAnalyticsViewsManagementCopiedView>;

/** Response returned by the Copy Views API. */
export type ZohoAnalyticsViewsManagementCopyViewsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the source-to-destination view mapping. */
	data?: {
		views?: ZohoAnalyticsViewsManagementCopiedViews | null;
	} | null;
};

/** Response returned by the Create Tag API. */
export type ZohoAnalyticsViewsManagementCreateTagResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the identifier of the newly created tag. */
	data?: {
		/** ID of the newly created tag, returned as a string. The read APIs return the same value as id. Use it as the tag-id path parameter and as a tagIds entry in the association APIs. */
		tagId?: string | null;
	} | null;
};

/** A single tab of a tabbed dashboard, together with the views it holds. */
export type ZohoAnalyticsViewsManagementDashboardTab = {
	/** Unique identifier of the tab. */
	tabId?: string | null;
	/** Display name of the tab. */
	tabName?: string | null;
	involvedViews?: ZohoAnalyticsViewsManagementInvolvedViews | null;
};

/** JSONArray holding the tabs of a tabbed dashboard. Returned only when withInvolvedMetaInfo is true, and restricted to Workspace Admins. */
export type ZohoAnalyticsViewsManagementDashboardTabs =
	Array<ZohoAnalyticsViewsManagementDashboardTab>;

/** A single active view that depends on the view the request was made for. */
export type ZohoAnalyticsViewsManagementDependentView = {
	/** Unique identifier of the dependent view. */
	viewId?: string | null;
	/** Display name of the dependent view. */
	viewName?: string | null;
	/** Integer type code of the dependent view. The code 9, for a dashboard tab, never appears here because tabs are not listed as dependents. */
	viewTypeId?: number | null;
	/** Human-readable type label of the dependent view, such as Chart View, Pivot View, Summary View, Query Table or Dashboard. These labels differ from the viewType strings returned by the Get View List API, where the same chart appears as AnalysisView. */
	viewType?: string | null;
};

/** JSONArray holding the active views that depend on the specified view, resolved through the full transitive chain. Empty when nothing depends on it. */
export type ZohoAnalyticsViewsManagementDependentViews =
	Array<ZohoAnalyticsViewsManagementDependentView>;

/** Response returned by the Get Tagged Views API. */
export type ZohoAnalyticsViewsManagementGetTaggedViewsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the tagged views. */
	data?: {
		views?: ZohoAnalyticsViewsManagementTaggedViews | null;
	} | null;
};

/** Response returned by the Get Tags List API. */
export type ZohoAnalyticsViewsManagementGetTagsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the tag list. */
	data?: {
		tags?: ZohoAnalyticsViewsManagementTags | null;
	} | null;
};

/** Response returned by the Get Trash Views API. */
export type ZohoAnalyticsViewsManagementGetTrashViewsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the trashed view list. */
	data?: {
		views?: ZohoAnalyticsViewsManagementTrashViews | null;
	} | null;
};

/** Response returned by the Get View Dependents API. */
export type ZohoAnalyticsViewsManagementGetViewDependentsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the dependent view list. */
	data?: {
		views?: ZohoAnalyticsViewsManagementDependentViews | null;
	} | null;
};

/** Response returned by the Get View Details API. */
export type ZohoAnalyticsViewsManagementGetViewDetailsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the view metadata. */
	data?: {
		views?: ZohoAnalyticsViewsManagementViewDetails | null;
	} | null;
};

/** Response returned by the Get View Tags API. */
export type ZohoAnalyticsViewsManagementGetViewTagsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the tags attached to the view. */
	data?: {
		tags?: ZohoAnalyticsViewsManagementTags | null;
	} | null;
};

/** Response returned by the Get View URL API. */
export type ZohoAnalyticsViewsManagementGetViewUrlResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the generated URL. */
	data?: {
		/** The complete, ready-to-use URL of the view, carrying the visual customisations and the filter criteria as query parameters. For a view made public with a private key, the key appears as a segment of the URL path. */
		viewUrl?: string | null;
	} | null;
};

/** Response returned by the Get View List API. */
export type ZohoAnalyticsViewsManagementGetViewsResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the view list. */
	data?: {
		views?: ZohoAnalyticsViewsManagementViewList | null;
	} | null;
};

/** Reference to a parent view or table that the requested view is built on. */
export type ZohoAnalyticsViewsManagementInvolvedView = {
	/** Unique identifier of the involved view. */
	viewId?: string | null;
	/** Display name of the involved view. */
	viewName?: string | null;
	/** Type of the involved view, such as Table, Chart View or Pivot View. */
	viewType?: string | null;
};

/** JSONArray holding the parent tables or views that the requested view is built on. Returned only when withInvolvedMetaInfo is true, and restricted to Workspace Admins. */
export type ZohoAnalyticsViewsManagementInvolvedViews =
	Array<ZohoAnalyticsViewsManagementInvolvedView>;

/** Response returned by the Save As View API. */
export type ZohoAnalyticsViewsManagementSaveAsViewResponse = {
	/** Status of the request. */
	status?: string | null;
	/** Summary of the operation performed. */
	summary?: string | null;
	/** Container that holds the identifier of the newly created view. */
	data?: {
		/** ID of the newly created view. Use this ID to reference the copy in subsequent APIs. */
		viewId?: string | null;
	} | null;
};

/** A tag of the workspace. */
export type ZohoAnalyticsViewsManagementTag = {
	/** Unique identifier of the tag, returned as a string. The Create Tag API returns the same value as tagId. This is the tag-id path parameter of the tag-side APIs and a tagIds entry for the view-side APIs. */
	id?: string | null;
	/** Display name of the tag, unique within the workspace. */
	name?: string | null;
	/** Hex colour of the tag, returned exactly as it was stored. */
	colorCode?: string | null;
};

/** A view that carries the tag. */
export type ZohoAnalyticsViewsManagementTaggedView = {
	/** Unique identifier of the view, returned as a string. This is the view-id path parameter of the Get View Tags, Add Multiple Tags To View and Remove Multiple Tags From View APIs. */
	id?: string | null;
	/** Display name of the view. */
	name?: string | null;
	/** Type of the view, returned as a name and never as a numeric code. */
	type?: string | null;
};

/** JSONArray holding the views that carry the tag and that the calling user is entitled to see. Empty when the tag labels nothing visible to the caller. */
export type ZohoAnalyticsViewsManagementTaggedViews =
	Array<ZohoAnalyticsViewsManagementTaggedView>;

/** JSONArray of tags. Empty when there are none. For the Get View Tags API it holds at most 10 entries. */
export type ZohoAnalyticsViewsManagementTags =
	Array<ZohoAnalyticsViewsManagementTag>;

/** Details of a single view that is currently in the trash of the workspace. */
export type ZohoAnalyticsViewsManagementTrashView = {
	/** ID of the trashed view, returned as a string. */
	viewId?: string | null;
	/** Display name the view carried at the time it was deleted. */
	viewName?: string | null;
	/** Type of the trashed view. */
	viewType?: string | null;
	/** Epoch timestamp in milliseconds at which the view was deleted, returned as a string. */
	deletedTime?: string | null;
	/** Email address of the user who deleted the view. */
	deletedBy?: string | null;
	/** Indicates that the view cannot be restored under the current plan, typically a Live Connect report on a plan that no longer supports Live Connect. Returned only when it is true. */
	isDisabled?: boolean | null;
	/** ID of the parent tabbed dashboard this tab belongs to. Returned only when viewType is DashTab. */
	tabParentId?: string | null;
	/** Display name of the parent tabbed dashboard. Returned only when viewType is DashTab. */
	tabParentName?: string | null;
	/** Position index of this tab within the parent tabbed dashboard. Returned only when viewType is DashTab. */
	tabPosition?: number | null;
};

/** JSONArray holding the views that are currently in the trash of the workspace. Empty when the trash holds nothing visible to the calling user. */
export type ZohoAnalyticsViewsManagementTrashViews =
	Array<ZohoAnalyticsViewsManagementTrashView>;

/** Metadata of a single column of a table or query table. */
export type ZohoAnalyticsViewsManagementViewColumn = {
	/** Unique identifier of the column. */
	columnId?: string | null;
	/** Display name of the column. */
	columnName?: string | null;
	/** Internal data type identifier of the column, such as PLAIN, DATE_AS_DATE or CURRENCY. */
	dataType?: string | null;
	/** Numeric ID of the data type. */
	dataTypeId?: number | null;
	/** Human-readable name of the data type, such as Plain Text, Date or Currency. */
	dataTypeName?: string | null;
	/** One-based position of the column within the table. */
	columnIndex?: number | null;
	/** Description of the column. An empty string when it has none. */
	columnDesc?: string | null;
	/** Maximum storage size of the column. */
	columnMaxSize?: number | null;
	/** Indicates whether the column accepts null values. */
	isNullable?: boolean | null;
	/** Default value applied to the column. An empty string when it has none. */
	defaultValue?: string | null;
	/** Name of the table this column looks up when it is a lookup, or foreign key, column. An empty string otherwise. */
	pkTableName?: string | null;
	/** Name of the column this column looks up when it is a lookup column. An empty string otherwise. */
	pkColumnName?: string | null;
	/** Display name of the formula expression for a formula column. An empty string for a regular column. */
	formulaDisplayName?: string | null;
	/** Indicates whether the column is hidden in the view. */
	isHidden?: boolean | null;
	/** Sort direction applied to this column. */
	sortedOrder?: number | null;
	/** Position of this column in the sort priority when several columns are sorted. -1 when the column takes no part in the sort order. */
	sortedIndex?: number | null;
	/** Date format pattern of the column, such as dd MMMM, yyyy. Returned only for date columns. */
	dateFormat?: string | null;
	/** Currency format pattern of the column. Returned only for currency columns. */
	currencyFormat?: string | null;
	/** Character used as the thousand separator. Returned only for numeric columns. */
	thousandSeparator?: string | null;
	/** Character used as the decimal separator. Returned only for numeric columns. */
	decimalSeparator?: string | null;
	/** Number of decimal places shown. Returned only for numeric columns. */
	decimalPlaces?: number | null;
};

/** JSONArray holding the column metadata of a table or query table. Returned only when withInvolvedMetaInfo is true, to every user with access to the view. */
export type ZohoAnalyticsViewsManagementViewColumns =
	Array<ZohoAnalyticsViewsManagementViewColumn>;

/** Metadata of the requested view. The extended attributes at the end of this list are returned only when withInvolvedMetaInfo is true. */
export type ZohoAnalyticsViewsManagementViewDetails = {
	/** Unique identifier of the view. */
	viewId?: string | null;
	/** Display name of the view. */
	viewName?: string | null;
	/** Description of the view. An empty string when the view has none. */
	viewDesc?: string | null;
	/** Type of the view. */
	viewType?: string | null;
	/** ID of the workspace this view belongs to. */
	workspaceId?: string | null;
	/** ID of the organization this view belongs to. */
	orgId?: string | null;
	/** Epoch timestamp in milliseconds at which the view was created, returned as a string. */
	createdTime?: string | null;
	/** Email address of the user who created the view. */
	createdBy?: string | null;
	/** Full name of the user who created the view. */
	createdByName?: string | null;
	/** ZUID of the user who created the view. */
	createdByZuId?: string | null;
	/** Epoch timestamp in milliseconds of the last design change to the view, returned as a string. */
	lastDesignModifiedTime?: string | null;
	/** Email address of the user who last changed the design of the view. */
	lastDesignModifiedBy?: string | null;
	/** Full name of the user who last changed the design of the view. */
	lastDesignModifiedByName?: string | null;
	/** ZUID of the user who last changed the design of the view. */
	lastDesignModifiedByZuId?: string | null;
	/** Indicates that the dashboard uses a tabbed layout. Returned only for tabbed dashboards, and returned regardless of withInvolvedMetaInfo. */
	isTabbedDashboard?: boolean | null;
	/** ID of the parent tabbed dashboard. Returned only when viewType is Tab. */
	parentViewId?: string | null;
	/** Indicates that the view is backed by a Live Connect data source. Returned only for live-connected views that are not dashboards. */
	isLive?: boolean | null;
	/** Number of rows held by the table or query table. It is 0 for a Live Connect table regardless of the volume of remote data. Returned only when withInvolvedMetaInfo is true, and restricted to Workspace Admins. */
	rowCount?: number | null;
	columns?: ZohoAnalyticsViewsManagementViewColumns | null;
	involvedViews?: ZohoAnalyticsViewsManagementInvolvedViews | null;
	tabs?: ZohoAnalyticsViewsManagementDashboardTabs | null;
};

/** JSONArray holding the views accessible to the calling user in the workspace. Empty when no view matches the filter. */
export type ZohoAnalyticsViewsManagementViewList =
	Array<ZohoAnalyticsViewsManagementViewListItem>;

/** Details of a single view in the workspace view list. */
export type ZohoAnalyticsViewsManagementViewListItem = {
	/** Unique identifier of the view. */
	viewId?: string | null;
	/** Display name of the view. */
	viewName?: string | null;
	/** Description of the view. An empty string when the view has none. */
	viewDesc?: string | null;
	/** Type of the view. */
	viewType?: string | null;
	/** ID of the base table an analysis view is built on, or of the parent tabbed dashboard for a tab. An empty string for tables and dashboards. */
	parentViewId?: string | null;
	/** ID of the folder that holds this view within the workspace. */
	folderId?: string | null;
	/** Epoch timestamp in milliseconds at which the view was created, returned as a string. */
	createdTime?: string | null;
	/** Email address of the user who created the view. */
	createdBy?: string | null;
	/** Epoch timestamp in milliseconds of the last change to the view, covering both data and design changes, returned as a string. */
	lastModifiedTime?: string | null;
	/** Email address of the user who last modified the view. */
	lastModifiedBy?: string | null;
	/** Indicates whether the requesting user has marked this view as a favorite. The value is user specific and is not a global property of the view. */
	isFavorite?: boolean | null;
	/** Email address of the user who shared this view with the requesting user. An empty string for Workspace Admins and Account or Organization Admins. */
	sharedBy?: string | null;
};

export type ZohoAnalyticsWorkspaceManagementBackupWorkspaceNowResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** Localised operation summary. "Backup workspace now" for this API. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** ID of the backup that was queued. Use it with Get Workspace Backup Status. */
		backupId?: string | null;
		/** The mode of the backup that was queued: the value you sent, or the default. */
		backupMode?: string | null;
		/** Always IN_PROGRESS in a success response. It is the state at the time of queuing, not the outcome. */
		status?: string | null;
	} | null;
};

/** JSONObject returned on successfully copying the workspace. */
export type ZohoAnalyticsWorkspaceManagementCopyWorkspaceResponse = {
	/** The status of the request. */
	status?: string | null;
	/** A short summary of the operation performed. It holds the value Copy workspace. */
	summary?: string | null;
	/** JSONObject that holds the ID of the newly created copy. */
	data?: {
		/** The unique ID of the workspace copy that was created. Use this value as the workspace-id in the subsequent API calls. */
		workspaceId?: string | null;
	} | null;
};

/** JSONObject returned on successfully creating the folder. */
export type ZohoAnalyticsWorkspaceManagementCreateFolderResponse = {
	/** The status of the request. */
	status?: string | null;
	/** A short summary of the operation performed. It holds the value Folder has been created successfully.. */
	summary?: string | null;
	/** JSONObject that holds the ID of the newly created folder. */
	data?: {
		/** The unique ID of the newly created folder. Use the Get Folder List API to retrieve the complete folder record. */
		folderId?: string | null;
	} | null;
};

/** JSONObject returned on successfully creating the workspace. */
export type ZohoAnalyticsWorkspaceManagementCreateWorkspaceResponse = {
	/** The status of the request. */
	status?: string | null;
	/** A short summary of the operation performed. It holds the value Create workspace. */
	summary?: string | null;
	/** JSONObject that holds the ID of the newly created workspace. */
	data?: {
		/** The unique ID of the newly created workspace. Use this value as the workspace-id in all the subsequent workspace specific API calls. */
		workspaceId?: string | null;
	} | null;
};

/** JSONObject that holds the details of a folder present in the workspace. */
export type ZohoAnalyticsWorkspaceManagementFolderDetails = {
	/** The unique ID of the folder. */
	folderId?: string | null;
	/** The display name of the folder. */
	folderName?: string | null;
	/** The description of the folder. It holds an empty string when the description is not set. */
	folderDesc?: string | null;
	/** The sort position of the folder within its hierarchy level. The default folder always holds -1, and the remaining folders are sorted in the ascending order of this value. */
	folderIndex?: number | null;
	/** Indicates whether the folder is the current default folder of the workspace. Exactly one folder of a workspace holds true at any point in time. */
	isDefault?: boolean | null;
	/** The ID of the parent folder, returned as a string. It holds -1 when the folder is at the root level and has no parent. */
	parentFolderId?: string | null;
};

/** JSONArray that holds the folders present in the workspace. It holds an empty array when the requesting user has access to no view in the workspace. */
export type ZohoAnalyticsWorkspaceManagementFolderList =
	Array<ZohoAnalyticsWorkspaceManagementFolderDetails>;

/** JSONObject that holds the folders present in the specified workspace. */
export type ZohoAnalyticsWorkspaceManagementGetFoldersResponse = {
	/** The status of the request. */
	status?: string | null;
	/** A short summary of the operation performed. It holds the value Get folders. */
	summary?: string | null;
	/** JSONObject that holds the folder list. */
	data?: {
		folders?: ZohoAnalyticsWorkspaceManagementFolderList | null;
	} | null;
};

export type ZohoAnalyticsWorkspaceManagementGetLinkableWorkspacesResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** "Get linkable workspaces" for this API. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** Candidate workspaces grouped by organisation. Always present; [] when nothing can be linked. Note the key is orgs, not clients - the compatibility and linking APIs use clients. */
		orgs?: Array<string> | null;
	} | null;
	/** orgs */
	orgs?: {
		/** Organisation ID. Empty string on the rare grouping where the server could not resolve an ID and returned the organisation name as the grouping key instead; orgName then carries that key. */
		orgId?: string | null;
		/** Organisation display name. */
		orgName?: string | null;
		/** Workspaces inside that organisation that may be offered as link candidates. May be empty for an organisation that has none. */
		workspaces?: Array<string> | null;
	} | null;
	/** workspaces */
	workspaces?: {
		/** Workspace ID. This is what goes into clients[].workspaceIds of Get Workspace Linking Compatibility and Link Workspaces. */
		workspaceId?: string | null;
		/** Workspace display name, for a user-facing picker. */
		workspaceName?: string | null;
	} | null;
};

export type ZohoAnalyticsWorkspaceManagementGetLinkedWorkspaceSyncDetailsResponse =
	{
		/** "success" on a successful call, "failure" on error. */
		status?: string | null;
		/** "Get linked workspace sync details" for this API. */
		summary?: string | null;
		/** Response payload wrapper. */
		data?: {
			/** One entry per requested (or resolved) sandbox. Always present; [] when the master has no links. Note the key is workspaces, not clients. */
			workspaces?: Array<string> | null;
		} | null;
		/** workspaces */
		workspaces?: {
			/** The link's identifier. */
			sandboxId?: string | null;
			/** The client workspace behind that link. */
			workspaceId?: string | null;
			/** Client workspace display name. */
			workspaceName?: string | null;
			/** What the last sync did. Always present. */
			lastSync?: Record<string, ZohoAnalyticsJsonValue> | null;
			/** true when the master has changes not yet pushed to this client. Native JSON boolean. */
			hasPendingEntities?: boolean | null;
			/** What the next sync would push. Always present, with three empty arrays when nothing is pending. */
			pendingEntities?: Record<string, ZohoAnalyticsJsonValue> | null;
		} | null;
		/** lastSync */
		lastSync?: {
			/** Time of the last successful sync as epoch milliseconds in a string, "0" when the link has never synced successfully. Same representation as the listing APIs - not a formatted date. */
			syncTime?: string | null;
			/** success, failure, partialSuccess, inProgress or unknown. See Sync Status Values. */
			syncStatus?: string | null;
			/** E-mail address of the user who ran that sync. */
			syncedBy?: string | null;
			/** Display name of that user. */
			syncedByName?: string | null;
			/** ZUID of that user, as a string. */
			syncedByZuId?: string | null;
			/** Per-entity outcome of the last sync, read from the stored sync state. Always present, with three empty arrays when no state is stored. */
			entities?: Record<string, ZohoAnalyticsJsonValue> | null;
		} | null;
		/** entities */
		entities?: {
			/** Data sources touched by the last sync: datasourceName, status, message. There is no datasourceId here - unlike the same structure in Get Workspace Linking Compatibility. */
			dataSources?: Array<string> | null;
		} | null;
		/** pendingEntities */
		pendingEntities?: {
			/** Always empty. Pending data sources are not reported; only tables and reports are. */
			dataSources?: Array<string> | null;
			/** tables */
			tables?: {
				/** created, updated or deleted - what the next sync will do to this entity on the client. See Modified Status Values. */
				modifiedStatus?: string | null;
			} | null;
		} | null;
	};

export type ZohoAnalyticsWorkspaceManagementGetLinkedWorkspacesForMasterWorkspaceResponse =
	{
		/** "Get linked workspaces for master workspace" for this API. */
		summary?: string | null;
		/** data */
		data?: {
			/** A single object, not an array. Always present, but an empty object {} when the master has no links the caller may see. Test for the presence of master rather than for an empty array. */
			linkedWorkspaces?: Record<string, ZohoAnalyticsJsonValue> | null;
		} | null;
	};

export type ZohoAnalyticsWorkspaceManagementGetLinkedWorkspacesForOrganizationResponse =
	{
		/** "success" on a successful call, "failure" on error. */
		status?: string | null;
		/** Localised operation summary - "Get linked workspaces for organization" for this API. Never branch on it. */
		summary?: string | null;
		/** Response payload wrapper. */
		data?: {
			/** One entry per master workspace that has at least one live link. Always present; [] when the organisation has no links, or when every link was filtered out by the permission check. A master with no clients never appears. */
			linkedWorkspaces?: Array<string> | null;
		} | null;
		/** linkedWorkspaces */
		linkedWorkspaces?: {
			/** The master workspace of this group. Always present. */
			master?: Record<string, ZohoAnalyticsJsonValue> | null;
			/** The master's clients, grouped by client organisation, in the order the links were read. Always present and never empty within an entry. */
			clients?: Array<string> | null;
		} | null;
		/** master */
		master?: {
			/** Master workspace ID, serialised as a string. */
			workspaceId?: string | null;
			/** Master workspace display name. This is also the grouping key - see Limitations. */
			workspaceName?: string | null;
			/** Organisation ID that owns the master. */
			orgId?: string | null;
			/** Organisation display name. On an on-premise build this is the calling user's full name rather than an organisation name. */
			orgName?: string | null;
		} | null;
		/** clients */
		clients?: {
			/** Client organisation ID. */
			orgId?: string | null;
			/** Client organisation display name. */
			orgName?: string | null;
			/** The linked client workspaces inside that organisation. */
			workspaces?: Array<string> | null;
		} | null;
		/** workspaces */
		workspaces?: {
			/** Client workspace ID. */
			workspaceId?: string | null;
			/** Client workspace display name. */
			workspaceName?: string | null;
			/** The link's identifier. Use it for Unlink Workspaces, Sync Linked Workspaces and Get Linked Workspace Sync Details. */
			sandboxId?: string | null;
			/** Summary of the most recent successful sync. Always present, with empty-ish members when the link has never synced. */
			lastSync?: Record<string, ZohoAnalyticsJsonValue> | null;
			/** true when the master has entities created, modified or deleted since the last successful sync to this client. Native JSON boolean. The detail behind it is in Get Linked Workspace Sync Details. */
			hasPendingEntities?: boolean | null;
		} | null;
		/** lastSync */
		lastSync?: {
			/** Time of the last successful sync as epoch milliseconds in a string ("1779226560981"). "0" when the link has never synced. Not a formatted date. */
			syncTime?: string | null;
			/** Outcome of the last sync as a stable enum - success, failure, partialSuccess, inProgress or unknown. See Sync Status Values. */
			syncStatus?: string | null;
			/** E-mail address of the user who ran that sync. */
			syncedBy?: string | null;
			/** Display name of that user. */
			syncedByName?: string | null;
			/** ZUID of that user, serialised as a string. */
			syncedByZuId?: string | null;
		} | null;
	};

export type ZohoAnalyticsWorkspaceManagementGetWorkspaceBackupStatusResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** Localised operation summary. "Get backup status" for this API. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** The backup ID from the URL. */
		backupId?: string | null;
		/** The backup's state. See Backup status Values. Note this is a field inside data, separate from the top-level status. */
		status?: string | null;
		/** STRUCTURE_AND_DATA or STRUCTURE. See backupMode Values. */
		backupMode?: string | null;
	} | null;
};

export type ZohoAnalyticsWorkspaceManagementGetWorkspaceBackupsResponse = {
	/** "success" on a successful call, "failure" on error. */
	status?: string | null;
	/** Localised operation summary. "Get workspace backups" for this API. */
	summary?: string | null;
	/** Response payload wrapper. */
	data?: {
		/** Whether backups are enabled for the workspace. Absent when the workspace has no backup information (see Notes). */
		backupEnabled?: boolean | null;
		/** true while a backup started with Backup Workspace Now is running. Absent in the same case. */
		isInstantBackupInProgress?: boolean | null;
		/** true when the most recent backup attempt failed. Absent in the same case. */
		isLastBackupFailed?: boolean | null;
		/** Time of the last failed backup, or "" when there is none. Absent in the same case. */
		lastBackupFailedTime?: string | null;
		/** The workspace's backup schedule. Present only when a schedule exists. Values are returned as stored and are not normalised; treat them as display values, not as an input to other APIs. */
		scheduleInfo?: {
			/** When the next scheduled backup will run. */
			nextScheduleTime?: string | null;
			/** Periodic unit of the schedule, where one is set. */
			periodicUnit?: string | null;
			/** Calendar frequency of the schedule, where one is set. Note the key is calendarFreq, not calendarFrequency. */
			calendarFreq?: string | null;
			/** Time of day of a calendar schedule. */
			calendarTime?: string | null;
			/** Day of the week of a calendar schedule. */
			calendarDay?: string | null;
			/** Day of the month of a calendar schedule. */
			calendarDate?: string | null;
		} | null;
		/** The retained backups. Always present; [] when there are none. */
		backups?: Array<{
			/** Backup ID. Use it in the other .../backups/<backup-id>/... URLs. Returned as a string. */
			backupId?: string | null;
			/** Creation date, dd-MMM-yyyy, for example 14-Jun-2025. */
			createdDate?: string | null;
			/** Creation date and time, dd-MMM-yyyy HH:mm:ss z, in the workspace's display time zone. */
			createdDateWithTime?: string | null;
			/** true for the most recently created backup. */
			isLatestBackup?: boolean | null;
			/** Version number of the backup, as recorded when it was taken. */
			version?: number | null;
			/** STRUCTURE_AND_DATA or STRUCTURE. See backupMode Values. */
			backupMode?: string | null;
			/** true only for a successfully completed backup that has a stored file. */
			isReadyToDownload?: boolean | null;
			/** true whenever isReadyToDownload is false - that is, for a failed backup and for any backup that has not completed successfully. It is not a precise failure flag; use Get Workspace Backup Status for the exact state. */
			isFailed?: boolean | null;
		}> | null;
	} | null;
};

/** JSONObject that holds the metadata of the specified workspace. */
export type ZohoAnalyticsWorkspaceManagementGetWorkspaceDetailsResponse = {
	/** The status of the request. */
	status?: string | null;
	/** A short summary of the operation performed. It holds the value Get workspace details. */
	summary?: string | null;
	/** JSONObject that holds the workspace metadata. */
	data?: {
		workspaces?: ZohoAnalyticsWorkspaceManagementWorkspaceInfo | null;
	} | null;
};

export type ZohoAnalyticsWorkspaceManagementGetWorkspaceLinkingCompatibilityResponse =
	{
		/** "success" on a successful call, "failure" on error. A workspace being incompatible is not a failure - the envelope is still success. */
		status?: string | null;
		/** "Get workspace linking compatibility" for this API. */
		summary?: string | null;
		/** Response payload wrapper. */
		data?: {
			/** One entry per organisation in the request, in request order. Always present. */
			clients?: Array<string> | null;
		} | null;
		/** clients */
		clients?: {
			/** Organisation ID, echoed from the request but serialised as a string. */
			orgId?: string | null;
			/** Organisation display name, resolved server-side. */
			orgName?: string | null;
			/** One report per workspace in that organisation's workspaceIds, in request order. A workspace the validator could not evaluate at all is omitted, so this array can be shorter than what you sent. */
			workspaces?: Array<string> | null;
		} | null;
		/** workspaces */
		workspaces?: {
			/** The candidate workspace. */
			workspaceId?: string | null;
			/** Its display name. */
			workspaceName?: string | null;
			/** true when the workspace can be linked as-is. This is the field Link Workspaces gates on. */
			isCompatible?: boolean | null;
			/** null when compatible. Otherwise either a workspace-level reason (already linked, unsupported configuration, …) or the fixed string "Some entities have conflicts" when the detail is in entities. */
			error?: string | null;
			/** The per-entity breakdown - null when the workspace was blocked for a workspace-level reason with no entity detail. Always a populated object otherwise, including for compatible workspaces, where its three arrays are empty. */
			entities?: Record<string, ZohoAnalyticsJsonValue> | null;
		} | null;
		/** entities */
		entities?: {
			/** Conflicting or noteworthy data sources. */
			dataSources?: Array<string> | null;
			/** Conflicting or noteworthy tables. */
			tables?: Array<string> | null;
			/** Conflicting or noteworthy reports. */
			views?: Array<string> | null;
		} | null;
		/** dataSources */
		dataSources?: {
			/** Data source ID. Present here but absent from the same structure in Get Linked Workspace Sync Details. */
			datasourceId?: string | null;
			/** Data source name. */
			datasourceName?: string | null;
			/** Per-entity verdict - success, warning or failure. See Entity Status Values. */
			status?: string | null;
			/** Human-readable reason. "Compatible" when the underlying reason is the no-conflict sentinel. Always rendered in English, regardless of the caller's locale. */
			message?: string | null;
		} | null;
	};

export type ZohoAnalyticsWorkspaceManagementGetWorkspaceRestoreStatusResponse =
	{
		/** "success" on a successful call, "failure" on error. */
		status?: string | null;
		/** Localised operation summary. "Get restore status" for this API. */
		summary?: string | null;
		/** Response payload wrapper. */
		data?: {
			/** The restore ID from the URL. */
			restoreId?: string | null;
			/** The restore's state: INIT, SUCCESS or FAILURE. See Restore status Values. */
			status?: string | null;
			/** The mode the restore applies: STRUCTURE_AND_DATA or STRUCTURE. */
			backupMode?: string | null;
		} | null;
	};

/** JSONObject that holds the secret key of the specified workspace. */
export type ZohoAnalyticsWorkspaceManagementGetWorkspaceSecretKeyResponse = {
	/** The status of the request. */
	status?: string | null;
	/** A short summary of the operation performed. It holds the value Get workspace secretkey. */
	summary?: string | null;
	/** JSONObject that holds the workspace secret key. */
	data?: {
		/** The current secret key of the workspace, given as a hexadecimal string. Pass this value as the workspaceKey in the Copy Workspace CONFIG while copying the workspace to a different organization. */
		workspaceKey?: string | null;
	} | null;
};

export type ZohoAnalyticsWorkspaceManagementRestoreWorkspaceFromBackupResponse =
	{
		/** "success" on a successful call, "failure" on error. */
		status?: string | null;
		/** Localised operation summary. "Restore workspace backup" for this API. */
		summary?: string | null;
		/** Response payload wrapper. */
		data?: {
			/** ID of the restore that was queued. Pass it to Get Workspace Restore Status. It is not the backupId. */
			restoreId?: string | null;
			/** The mode that will be restored: the effective restoreMode, after the default is applied. */
			backupMode?: string | null;
			/** Always IN_PROGRESS in a success response. It is the state at the time of queuing, not the outcome. */
			status?: string | null;
		} | null;
	};

/** JSONObject that holds the metadata of a single workspace. */
export type ZohoAnalyticsWorkspaceManagementWorkspaceInfo = {
	/** The unique ID of the workspace. */
	workspaceId?: string | null;
	/** The display name of the workspace. */
	workspaceName?: string | null;
	/** The description of the workspace. It holds an empty string when the description is not set. */
	workspaceDesc?: string | null;
	/** The time at which the workspace was created, given as a Unix timestamp in milliseconds. */
	createdTime?: string | null;
	/** The email address of the user who created the workspace. */
	createdBy?: string | null;
	/** The ID of the organization that owns the workspace. */
	orgId?: string | null;
	userRoleInfo?: ZohoAnalyticsWorkspaceManagementWorkspaceUserRoleInfo | null;
};

/** JSONObject that holds the role details of the requesting user within the workspace. It is returned only when withUserRoleInfo is set to true. */
export type ZohoAnalyticsWorkspaceManagementWorkspaceUserRoleInfo = {
	/** Indicates whether the requesting user is assigned a custom role in the workspace. */
	isCustomRoleUser?: boolean | null;
	/** The numeric ID of the role held by the requesting user. It is 0 for the standard organization roles such as Account Admin and Organization Admin, and holds the custom role ID for custom role users. */
	roleId?: number | null;
	/** The display name of the role held by the requesting user, such as Account Admin, Organization Admin, Workspace Admin, User, Viewer, or the name of a custom role. */
	roleName?: string | null;
};

export type ZohoAnalyticsOperationInputs = {
	'alerts.changeAlertStatus': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsSchedulesAlertsChangeAlertStatusConfigInput;
	};
	'alerts.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsSchedulesAlertsCreateAlertConfigInput;
	};
	'alerts.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsSchedulesAlertsDeleteAlertsConfigInput;
	};
	'alerts.getAlertConfiguration': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the alert. */
		alert_id: string;
	};
	'alerts.getAlertEvents': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the alert. */
		alert_id: string;
		/** Configuration for this request. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsSchedulesAlertsGetAlertEventsConfigInput;
	};
	'alerts.getAlertsInView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'alerts.getAlertsInWorkspace': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'alerts.getViewMetadataFor': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'alerts.runAlert': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the alert. */
		alert_id: string;
		CONFIG?: ZohoAnalyticsSchedulesAlertsRunAlertConfigInput;
	};
	'alerts.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the alert. */
		alert_id: string;
		CONFIG: ZohoAnalyticsSchedulesAlertsUpdateAlertConfigInput;
	};
	'autoAnalysis.autoAnalyseColumn': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the column. */
		column_id: string;
	};
	'autoAnalysis.autoAnalyseView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG?: ZohoAnalyticsViewsManagementAutoAnalyseViewConfigInput;
	};
	'autoMl.autoMLWhatIfAnalysis': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the AutoML analysis. */
		analysis_id: string;
		/** ID of the AutoML analysis model. */
		model_id: string;
		CONFIG: ZohoAnalyticsDsmlAutoMLWhatIfAnalysisConfigInput;
	};
	'autoMl.createAutoMLAnalysis': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsDsmlCreateAutoMLAnalysisConfigInput;
	};
	'autoMl.createAutoMLAnalysisDeployment': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the AutoML analysis. */
		analysis_id: string;
		/** ID of the AutoML analysis model. */
		model_id: string;
		CONFIG: ZohoAnalyticsDsmlCreateAutoMLAnalysisDeploymentConfigInput;
	};
	'autoMl.deleteAutoMLAnalysis': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the AutoML analysis. */
		analysis_id: string;
	};
	'autoMl.deleteAutoMLAnalysisModel': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the AutoML analysis. */
		analysis_id: string;
		/** ID of the AutoML analysis model. */
		model_id: string;
	};
	'autoMl.deleteAutoMLAnalysisModelDeployment': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the AutoML analysis. */
		analysis_id: string;
		/** ID of the AutoML analysis deployment. */
		deployment_id: string;
	};
	'autoMl.getAutoMLAnalysisDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the AutoML analysis. */
		analysis_id: string;
	};
	'autoMl.getAutoMLAnalysisInOrg': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'autoMl.getAutoMLAnalysisInWorkspace': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'autoMl.getDeploymentsForModel': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the AutoML analysis. */
		analysis_id: string;
		/** ID of the AutoML analysis model. */
		model_id: string;
	};
	'autoMl.runAutoMLAnalysis': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the AutoML analysis. */
		analysis_id: string;
		/** ID of the AutoML analysis deployment. */
		deployment_id: string;
	};
	'backups.backupWorkspaceNow': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		CONFIG?: ZohoAnalyticsWorkspaceManagementBackupWorkspaceNowConfigInput;
	};
	'backups.downloadWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** ID of the backup. */
		backup_id: string;
	};
	'backups.getWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'backups.getWorkspaceBackupStatus': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** ID of the backup. */
		backup_id: string;
	};
	'backups.getWorkspaceRestoreStatus': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** ID of the restore. */
		restore_id: string;
	};
	'backups.restoreWorkspaceFrom': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** ID of the backup. */
		backup_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementRestoreWorkspaceFromBackupConfigInput;
	};
	'columns.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaAddColumnConfigInput;
	};
	'columns.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the column. */
		column_id: string;
		CONFIG?: ZohoAnalyticsDataModelingSchemaDeleteColumnConfigInput;
	};
	'columns.getColumnDependents': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the column. */
		column_id: string;
	};
	'columns.hideColumns': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaHideShowColumnConfigInput;
	};
	'columns.reorderColumns': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaReorderColumnsConfigInput;
	};
	'columns.showColumns': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaHideShowColumnConfigInput;
	};
	'columns.sortDataBy': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaSortDataByColumnsConfigInput;
	};
	'columns.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the column. */
		column_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaRenameColumnConfigInput;
	};
	'connections.getDatasources': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'connections.getLastImportDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'connections.refetchDatasource': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG?: ZohoAnalyticsDataOperationsRefetchDataConfigInput;
	};
	'connections.syncDatasource': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the datasource. */
		datasource_id: string;
		CONFIG?: ZohoAnalyticsDataOperationsSyncDataConfigInput;
	};
	'connections.updateDatasource': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the datasource. */
		datasource_id: string;
		CONFIG: ZohoAnalyticsDataOperationsDatasourceConnectionConfigInput;
	};
	'dashboards.create': {
		/** ID of the organization that owns the workspace. */
		organization_id: string;
		/** ID of the workspace in which the dashboard is created. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsReportsDashboardsCreateDashboardConfigInput;
	};
	'dashboards.getDashboardMetadata': {
		/** ID of the organization that owns the workspace. */
		organization_id: string;
		/** ID of the workspace that contains the dashboard. */
		workspace_id: string;
		/** ID of the dashboard whose configuration is returned. */
		dashboard_id: string;
		/** JSONObject naming which section of the dashboard configuration to return. Omitted: everything. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsReportsDashboardsGetDashboardMetadataConfigInput;
	};
	'dashboards.update': {
		/** ID of the organization that owns the workspace. */
		organization_id: string;
		/** ID of the workspace that contains the dashboard. */
		workspace_id: string;
		/** ID of the dashboard to update. */
		dashboard_id: string;
		CONFIG: ZohoAnalyticsReportsDashboardsUpdateDashboardConfigInput;
	};
	'domains.disableDomainWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'domains.enableDomainWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'emailSchedules.changeEmailScheduleStatus': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the email schedule. */
		schedule_id: string;
		CONFIG: ZohoAnalyticsSchedulesAlertsChangeEmailScheduleStatusConfigInput;
	};
	'emailSchedules.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsSchedulesAlertsCreateEmailScheduleConfigInput;
	};
	'emailSchedules.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the email schedule. */
		schedule_id: string;
	};
	'emailSchedules.list': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'emailSchedules.triggerEmailSchedule': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the email schedule. */
		schedule_id: string;
	};
	'emailSchedules.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the email schedule. */
		schedule_id: string;
		CONFIG: ZohoAnalyticsSchedulesAlertsUpdateEmailScheduleConfigInput;
	};
	'embeds.getEmbedUrl': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** Config parameter that controls the permissions carried by the embed URL, the rows and columns visible through it, and how long it stays valid. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsSharePublishGetEmbedUrlConfigInput;
	};
	'exportJobs.createExportJobSQLQuery': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** JSONObject with configuration to create an export job using an SQL SELECT statement. (Refer `ExportJobConfigSQLQuery` schema). As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG: ZohoAnalyticsDataOperationsExportJobConfigSQLQueryInput;
	};
	'exportJobs.createExportJobViewId': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** JSONObject with configuration to initiate an export job for the specified view. (Refer `ExportJobConfigViewId` schema). As this is a GET request, the value must be stringified and URL encoded before it is sent. Optional - when it is not sent, a csv export of the whole view is queued with the… */
		CONFIG?: ZohoAnalyticsDataOperationsExportJobConfigViewIdInput;
	};
	'exportJobs.downloadExportedData': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** The unique identifier of the import/export job. */
		job_id: string;
	};
	'exportJobs.getExportJobDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** The unique identifier of the import/export job. */
		job_id: string;
	};
	'exports.exportDataView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** JSONObject with configuration to export data from the specified view. (Refer `ExportConfig` schema). Optional - when it is not sent the whole view is exported as csv with the default settings. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsDataOperationsExportConfigInput;
	};
	'folders.changeFolderHierarchy': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** The ID of the folder. It can be obtained using the Get Folder List API. */
		folder_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementChangeFolderHierarchyConfigInput;
	};
	'folders.changeFolderPosition': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** The ID of the folder. It can be obtained using the Get Folder List API. */
		folder_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementChangeFolderPositionConfigInput;
	};
	'folders.create': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementCreateFolderConfigInput;
	};
	'folders.delete': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** The ID of the folder. It can be obtained using the Get Folder List API. */
		folder_id: string;
		CONFIG?: ZohoAnalyticsWorkspaceManagementDeleteFolderConfigInput;
	};
	'folders.list': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'folders.makeDefault': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** The ID of the folder. It can be obtained using the Get Folder List API. */
		folder_id: string;
	};
	'folders.moveViewsTo': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementMoveViewsToFolderConfigInput;
	};
	'folders.update': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** The ID of the folder. It can be obtained using the Get Folder List API. */
		folder_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementRenameFolderConfigInput;
	};
	'formulaColumns.copyFormulas': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the destination organisation. Send this when an Organization Admin copies into a workspace that belongs to an organisation other than the one identified by ZANALYTICS-ORGID. */
		destination_organization_id?: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaCopyFormulasConfigInput;
	};
	'formulaColumns.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaAddFormulaColumnConfigInput;
	};
	'formulaColumns.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the formula. */
		formula_id: string;
		CONFIG?: ZohoAnalyticsDataModelingSchemaDeleteFormulaColumnConfigInput;
	};
	'formulaColumns.getCustomFormulaList': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'formulaColumns.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the formula. */
		formula_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaEditFormulaColumnConfigInput;
	};
	'formulas.addAggregate': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaAddAggregateFormulaConfigInput;
	};
	'formulas.deleteAggregate': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the formula. */
		formula_id: string;
		CONFIG?: ZohoAnalyticsDataModelingSchemaDeleteAggregateFormulaConfigInput;
	};
	'formulas.editAggregate': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the formula. */
		formula_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaEditAggregateFormulaConfigInput;
	};
	'formulas.getAggregateFormulaDependents': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the formula. */
		formula_id: string;
	};
	'formulas.getAggregateFormulaList': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'formulas.getAggregateFormulaValue': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the formula. */
		formula_id: string;
	};
	'formulas.getAggregateFormulasInWorkspace': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'groups.addGroupMembers': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the group. */
		group_id: string;
		CONFIG: ZohoAnalyticsUserGroupsGroupMembersConfigInput;
	};
	'groups.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsUserGroupsCreateGroupConfigInput;
	};
	'groups.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the group. */
		group_id: string;
	};
	'groups.getGroupDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the group. */
		group_id: string;
	};
	'groups.list': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'groups.removeGroupMembers': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the group. */
		group_id: string;
		CONFIG: ZohoAnalyticsUserGroupsGroupMembersRemovalConfigInput;
	};
	'groups.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the group. */
		group_id: string;
		CONFIG: ZohoAnalyticsUserGroupsRenameGroupConfigInput;
	};
	'importJobs.batchImportExistingTable': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** The batch file to be imported. Format should be multipart/form-data. Maximum allowed size per batch is 100 MB. */
		FILE: FileInput;
		CONFIG: ZohoAnalyticsDataOperationsBatchImportConfigExistingTableInput;
	};
	'importJobs.batchImportNewTable': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** The batch file to be imported. Format should be multipart/form-data. Maximum allowed size per batch is 100 MB. */
		FILE: FileInput;
		CONFIG: ZohoAnalyticsDataOperationsBatchImportConfigNewTableInput;
	};
	'importJobs.createImportJobExistingTable': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** The file to be imported. Format should be multipart/form-data. Maximum allowed file size is 100 MB. */
		FILE: FileInput;
		CONFIG: ZohoAnalyticsDataOperationsBulkImportConfigExistingTableInput;
	};
	'importJobs.createImportJobNewTable': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** The file to be imported. Format should be multipart/form-data. Maximum allowed file size is 100 MB. */
		FILE: FileInput;
		CONFIG: ZohoAnalyticsDataOperationsBulkImportConfigNewTableInput;
	};
	'importJobs.getImportJobDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** The unique identifier of the import/export job. */
		job_id: string;
	};
	'imports.importDataExistingTable': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** The file to be imported. Maximum allowed file size is 20 MB. Send either FILE or DATA, not both. */
		FILE?: FileInput;
		/** The raw string to be imported, in the format declared by fileType in CONFIG. Send either FILE or DATA, not both. */
		DATA?: string;
		CONFIG: ZohoAnalyticsDataOperationsImportConfigExistingTableInput;
	};
	'imports.importDataNewTable': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** The file to be imported. Maximum allowed file size is 20 MB. Send either FILE or DATA, not both. */
		FILE?: FileInput;
		/** The raw string to be imported, in the format declared by fileType in CONFIG. Send either FILE or DATA, not both. */
		DATA?: string;
		CONFIG: ZohoAnalyticsDataOperationsImportConfigNewTableInput;
	};
	'linkedWorkspaces.create': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementSyncLinkedWorkspacesConfigInput;
	};
	'linkedWorkspaces.getLinkableWorkspaces': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'linkedWorkspaces.getLinkedWorkspaceSyncDetails': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** Configuration for this request. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsWorkspaceManagementGetLinkedWorkspaceSyncDetailsConfigInput;
	};
	'linkedWorkspaces.getLinkedWorkspacesForMasterWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'linkedWorkspaces.getLinkedWorkspacesForOrganization': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'linkedWorkspaces.getWorkspaceLinkingCompatibility': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** Configuration for this request. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG: ZohoAnalyticsWorkspaceManagementGetWorkspaceLinkingCompatibilityConfigInput;
	};
	'linkedWorkspaces.linkWorkspaces': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementLinkWorkspacesConfigInput;
	};
	'linkedWorkspaces.unlinkWorkspaces': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementUnlinkWorkspacesConfigInput;
	};
	'lookups.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the column. */
		column_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaAddLookupConfigInput;
	};
	'lookups.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** ID of the column. */
		column_id: string;
		CONFIG?: ZohoAnalyticsDataModelingSchemaRemoveLookupConfigInput;
	};
	'organizationResources.listDashboards': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** JSONObject that selects the workspaces to scan, pages the result and filters it by dashboard name. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsOrgManagementGetOrgDashboardsConfigInput;
	};
	'organizationResources.listRecentItems': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'organizationResources.listWorkspaces': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'organizations.getMetaDetails': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** JSONObject that holds the name of the workspace, and optionally the name of a view within it, to be resolved into IDs. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG: ZohoAnalyticsOrgManagementGetMetaDetailsConfigInput;
	};
	'organizations.getResourceDetails': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'organizations.getSubscriptionDetails': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'organizations.list': Record<string, never>;
	'publishing.createPrivateUrl': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG?: ZohoAnalyticsSharePublishCreatePrivateUrlConfigInput;
	};
	'publishing.getPrivateUrl': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** Config parameter that controls the domain used to build the private URL. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsSharePublishGetPrivateUrlConfigInput;
	};
	'publishing.getPublishConfigurations': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'publishing.makeViewsPublic': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG?: ZohoAnalyticsSharePublishMakeViewsPublicConfigInput;
	};
	'publishing.removePrivateAccess': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'publishing.removePublicPermission': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'publishing.updatePublishConfigurations': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsSharePublishUpdatePublishConfigurationsConfigInput;
	};
	'queryTables.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaCreateQueryTableConfigInput;
	};
	'queryTables.getQueryTableDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the query table. Obtained from the Get Query Tables API. */
		querytable_id: string;
	};
	'queryTables.list': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** Configuration that filters, paginates and sorts the list of query tables. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsDataModelingSchemaGetQueryTablesConfigInput;
	};
	'queryTables.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the query table. Obtained from the Get Query Tables API. */
		querytable_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaEditQueryTableConfigInput;
	};
	'reports.create': {
		/** ID of the organization that owns the workspace. */
		organization_id: string;
		/** ID of the workspace in which the analysis view is created. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsReportsDashboardsCreateReportConfigInput;
	};
	'reports.getReportMetadata': {
		/** ID of the organization that owns the workspace. */
		organization_id: string;
		/** ID of the workspace that contains the analysis view. */
		workspace_id: string;
		/** ID of the report (view) whose metadata is returned. */
		view_id: string;
	};
	'reports.update': {
		/** ID of the organization that owns the workspace. */
		organization_id: string;
		/** ID of the workspace that contains the analysis view. */
		workspace_id: string;
		/** ID of the report (view) to update. */
		view_id: string;
		CONFIG: ZohoAnalyticsReportsDashboardsUpdateReportConfigInput;
	};
	'roles.createCustom': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		CONFIG: ZohoAnalyticsUserGroupsCreateCustomRoleConfigInput;
	};
	'roles.deleteCustom': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the custom role. */
		role_id: string;
	};
	'roles.getCustom': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'roles.updateCustom': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the custom role. */
		role_id: string;
		CONFIG: ZohoAnalyticsUserGroupsUpdateCustomRoleConfigInput;
	};
	'rows.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataOperationsAddRowConfigInput;
	};
	'rows.deleteMany': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataOperationsDeleteRowsConfigInput;
	};
	'rows.updateMany': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsDataOperationsUpdateRowsConfigInput;
	};
	'security.getOrgAccessRestrictions': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'security.getWorkspaceAccessRestrictions': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'security.updateOrgAccessRestrictions': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		CONFIG: ZohoAnalyticsOrgManagementUpdateOrgAccessRestrictionsConfigInput;
	};
	'security.updateWorkspaceAccessRestrictions': {
		/** ID of the organisation on which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsOrgManagementUpdateWorkspaceAccessRestrictionsConfigInput;
	};
	'shares.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsSharePublishRemoveShareConfigInput;
	};
	'shares.getSharedDetailsForViews': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** Config parameter that specifies the views whose shared details have to be fetched. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG: ZohoAnalyticsSharePublishGetSharedDetailsConfigInput;
	};
	'shares.getUserPermissions': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'shares.getWorkspaceSharedDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'shares.shareViews': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsSharePublishShareViewsConfigInput;
	};
	'shares.updateSharedDetailsForView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsSharePublishUpdateSharedDetailsConfigInput;
	};
	'slideshows.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsSharePublishCreateSlideshowConfigInput;
	};
	'slideshows.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the slide. */
		slide_id: string;
	};
	'slideshows.getSlideshowDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the slide. */
		slide_id: string;
	};
	'slideshows.getSlideshowUrl': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the slide. */
		slide_id: string;
		/** Config parameter that controls how the slideshow is rendered when it is opened through the returned URL. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsSharePublishGetSlideshowUrlConfigInput;
	};
	'slideshows.list': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'slideshows.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the slide. */
		slide_id: string;
		CONFIG: ZohoAnalyticsSharePublishUpdateSlideshowConfigInput;
	};
	'tables.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaCreateTableConfigInput;
	};
	'tables.getTableMetadata': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'tags.addTagToViews': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the tag. */
		tag_id: string;
		CONFIG: ZohoAnalyticsViewsManagementAddTagToViewsConfigInput;
	};
	'tags.addTagsToView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsViewsManagementAddTagsToViewConfigInput;
	};
	'tags.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsViewsManagementCreateTagConfigInput;
	};
	'tags.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the tag. */
		tag_id: string;
	};
	'tags.getTaggedViews': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the tag. */
		tag_id: string;
		/** JSONObject that pages the list of tagged views. As this is a GET request, the value must be stringified and URL encoded before it is sent. Omit it to return every view carrying the tag. */
		CONFIG?: ZohoAnalyticsViewsManagementGetTaggedViewsConfigInput;
	};
	'tags.getView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'tags.list': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'tags.removeTagFromViews': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the tag. */
		tag_id: string;
		CONFIG: ZohoAnalyticsViewsManagementRemoveTagFromViewsConfigInput;
	};
	'tags.removeTagsFromView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsViewsManagementRemoveTagsFromViewConfigInput;
	};
	'tags.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the tag. */
		tag_id: string;
		CONFIG: ZohoAnalyticsViewsManagementUpdateTagConfigInput;
	};
	'trash.deleteTrashView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG?: ZohoAnalyticsViewsManagementDeleteTrashViewConfigInput;
	};
	'trash.getTrashViews': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'trash.restoreTrashView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG?: ZohoAnalyticsViewsManagementRestoreTrashViewConfigInput;
	};
	'users.changeUserRole': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		CONFIG: ZohoAnalyticsUserGroupsChangeUserRoleConfigInput;
	};
	'users.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		CONFIG: ZohoAnalyticsUserGroupsAddUsersConfigInput;
	};
	'users.deActivate': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		CONFIG: ZohoAnalyticsUserGroupsDeactivateUsersConfigInput;
	};
	'users.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		CONFIG: ZohoAnalyticsUserGroupsRemoveUsersConfigInput;
	};
	'users.getOrgAdmins': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'users.list': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
	};
	'users.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		CONFIG: ZohoAnalyticsUserGroupsActivateUsersConfigInput;
	};
	'variables.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaVariableConfigInput;
	};
	'variables.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the variable. */
		variable_id: string;
	};
	'variables.getVariableDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the variable. */
		variable_id: string;
	};
	'variables.list': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'variables.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the variable. */
		variable_id: string;
		CONFIG: ZohoAnalyticsDataModelingSchemaVariableConfigInput;
	};
	'viewPreferences.addFavoriteView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'viewPreferences.removeFavoriteView': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'views.create': {
		/** ID of an organization, but which one depends on the caller. When ZANALYTICS-DEST-ORGID is not sent - the Account Admin route - this header carries the destination organization, because the permission check validates the caller's admin rights in the destination. When ZANALYTICS-DEST-ORGID is sent… */
		organization_id: string;
		/** ID of the destination organization. It is meant for an Organization Admin who holds admin access in several organizations and wants to copy into one of them while keeping their own organization in ZANALYTICS-ORGID. When it is sent, it overrides destination resolution and the service validates… */
		destination_organization_id?: string;
		/** ID of the source workspace that holds the views to be copied. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsViewsManagementCopyViewsConfigInput;
	};
	'views.createSimilar': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsViewsManagementCreateSimilarViewsConfigInput;
	};
	'views.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG?: ZohoAnalyticsViewsManagementDeleteViewConfigInput;
	};
	'views.getViewDependents': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
	};
	'views.getViewDetails': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the view. */
		view_id: string;
		/** JSONObject that controls whether extended metadata is returned along with the base view attributes. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsViewsManagementGetViewDetailsConfigInput;
	};
	'views.getViewUrl': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		/** JSONObject that controls the appearance of the view in the generated URL and, optionally, the data filter applied to it. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsViewsManagementGetViewUrlConfigInput;
	};
	'views.list': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** JSONObject that filters, pages and sorts the view list. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsViewsManagementGetViewListConfigInput;
	};
	'views.saveAs': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsViewsManagementSaveAsViewConfigInput;
	};
	'views.update': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		/** ID of the view. */
		view_id: string;
		CONFIG: ZohoAnalyticsViewsManagementRenameViewConfigInput;
	};
	'workspacePreferences.addDefaultWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'workspacePreferences.addFavoriteWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'workspacePreferences.removeDefaultWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'workspacePreferences.removeFavoriteWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'workspaceUsers.addWorkspaceAdmins': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsUserGroupsAddWorkspaceAdminConfigInput;
	};
	'workspaceUsers.changeWorkspaceUsersRole': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsUserGroupsChangeWorkspaceUsersRoleConfigInput;
	};
	'workspaceUsers.changeWorkspaceUsersStatus': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsUserGroupsChangeWorkspaceUsersStatusConfigInput;
	};
	'workspaceUsers.create': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsUserGroupsAddWorkspaceUsersConfigInput;
	};
	'workspaceUsers.delete': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsUserGroupsDeleteWorkspaceUsersConfigInput;
	};
	'workspaceUsers.getWorkspaceAdmins': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'workspaceUsers.list': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
	};
	'workspaceUsers.removeWorkspaceAdmins': {
		/** Organization ID. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** ID of the workspace. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsUserGroupsRemoveWorkspaceAdminConfigInput;
	};
	'workspaces.copyWorkspace': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the destination organization into which the workspace has to be copied. It is used by Organization Admins who have admin access in more than one organization. When this header is present, the system validates that the requesting user is a member of the specified organization and uses… */
		destination_organization_id?: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementCopyWorkspaceConfigInput;
	};
	'workspaces.create': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementCreateWorkspaceConfigInput;
	};
	'workspaces.delete': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
	};
	'workspaces.exportAsTemplate': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** JSONObject that holds the IDs of the views to be exported and the name of the template file. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG: ZohoAnalyticsWorkspaceManagementExportTemplateConfigInput;
	};
	'workspaces.get': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** JSONObject that controls the details returned for the workspace. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsWorkspaceManagementGetWorkspaceInfoConfigInput;
	};
	'workspaces.getWorkspaceSecretKey': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		/** JSONObject that controls whether the workspace secret key has to be regenerated. As this is a GET request, the value must be stringified and URL encoded before it is sent. */
		CONFIG?: ZohoAnalyticsWorkspaceManagementGetWorkspaceSecretKeyConfigInput;
	};
	'workspaces.update': {
		/** The ID of the organization in which the operation has to be performed. It is shown in the Zoho Analytics UI under Settings > Organisation. */
		organization_id: string;
		/** The ID of the workspace. It can be obtained using any of the workspace list APIs. */
		workspace_id: string;
		CONFIG: ZohoAnalyticsWorkspaceManagementRenameWorkspaceConfigInput;
	};
};

export type ZohoAnalyticsOperationOutputs = {
	'alerts.changeAlertStatus': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.create': ZohoAnalyticsSchedulesAlertsCreateAlertResponse;
	'alerts.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.getAlertConfiguration': ZohoAnalyticsSchedulesAlertsGetAlertConfigurationResponse;
	'alerts.getAlertEvents': ZohoAnalyticsSchedulesAlertsGetAlertEventsResponse;
	'alerts.getAlertsInView': ZohoAnalyticsSchedulesAlertsGetAlertsInViewResponse;
	'alerts.getAlertsInWorkspace': ZohoAnalyticsSchedulesAlertsGetAlertsInWorkspaceResponse;
	'alerts.getViewMetadataFor': ZohoAnalyticsSchedulesAlertsGetViewMetadataForAlertResponse;
	'alerts.runAlert': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'autoAnalysis.autoAnalyseColumn': ZohoAnalyticsViewsManagementAutoAnalyseResponse;
	'autoAnalysis.autoAnalyseView': ZohoAnalyticsViewsManagementAutoAnalyseResponse;
	'autoMl.autoMLWhatIfAnalysis': ZohoAnalyticsDsmlAutoMLWhatIfAnalysisResponse;
	'autoMl.createAutoMLAnalysis': ZohoAnalyticsDsmlCreateAutoMLAnalysisResponse;
	'autoMl.createAutoMLAnalysisDeployment': ZohoAnalyticsDsmlCreateAutoMLAnalysisDeploymentResponse;
	'autoMl.deleteAutoMLAnalysis': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'autoMl.deleteAutoMLAnalysisModel': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'autoMl.deleteAutoMLAnalysisModelDeployment': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'autoMl.getAutoMLAnalysisDetails': ZohoAnalyticsDsmlGetAutoMLAnalysisDetailsResponse;
	'autoMl.getAutoMLAnalysisInOrg': ZohoAnalyticsDsmlGetAutoMLAnalysisInOrgResponse;
	'autoMl.getAutoMLAnalysisInWorkspace': ZohoAnalyticsDsmlGetAutoMLAnalysisInWorkspaceResponse;
	'autoMl.getDeploymentsForModel': ZohoAnalyticsDsmlGetDeploymentsForModelResponse;
	'autoMl.runAutoMLAnalysis': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'backups.backupWorkspaceNow': ZohoAnalyticsWorkspaceManagementBackupWorkspaceNowResponse;
	'backups.downloadWorkspace': FileOutput;
	'backups.getWorkspace': ZohoAnalyticsWorkspaceManagementGetWorkspaceBackupsResponse;
	'backups.getWorkspaceBackupStatus': ZohoAnalyticsWorkspaceManagementGetWorkspaceBackupStatusResponse;
	'backups.getWorkspaceRestoreStatus': ZohoAnalyticsWorkspaceManagementGetWorkspaceRestoreStatusResponse;
	'backups.restoreWorkspaceFrom': ZohoAnalyticsWorkspaceManagementRestoreWorkspaceFromBackupResponse;
	'columns.create': ZohoAnalyticsDataModelingSchemaAddColumnResponse;
	'columns.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'columns.getColumnDependents': ZohoAnalyticsDataModelingSchemaGetColumnDependentsResponse;
	'columns.hideColumns': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'columns.reorderColumns': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'columns.showColumns': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'columns.sortDataBy': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'columns.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'connections.getDatasources': ZohoAnalyticsDataOperationsGetDatasourcesResponse;
	'connections.getLastImportDetails': ZohoAnalyticsDataOperationsGetLastImportDetailsResponse;
	'connections.refetchDatasource': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'connections.syncDatasource': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'connections.updateDatasource': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'dashboards.create': ZohoAnalyticsReportsDashboardsCreateDashboardResponse;
	'dashboards.getDashboardMetadata': ZohoAnalyticsReportsDashboardsGetDashboardMetadataResponse;
	'dashboards.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'domains.disableDomainWorkspace': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'domains.enableDomainWorkspace': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'emailSchedules.changeEmailScheduleStatus': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'emailSchedules.create': ZohoAnalyticsSchedulesAlertsCreateEmailScheduleResponse;
	'emailSchedules.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'emailSchedules.list': ZohoAnalyticsSchedulesAlertsGetEmailSchedulesResponse;
	'emailSchedules.triggerEmailSchedule': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'emailSchedules.update': ZohoAnalyticsSchedulesAlertsUpdateEmailScheduleResponse;
	'embeds.getEmbedUrl': ZohoAnalyticsSharePublishGetEmbedUrlResponse;
	'exportJobs.createExportJobSQLQuery': ZohoAnalyticsDataOperationsExportJobCreationResponse;
	'exportJobs.createExportJobViewId': ZohoAnalyticsDataOperationsExportJobCreationResponse;
	'exportJobs.downloadExportedData': ZohoAnalyticsJsonValue;
	'exportJobs.getExportJobDetails': ZohoAnalyticsDataOperationsExportJobDetailsResponse;
	'exports.exportDataView': ZohoAnalyticsJsonValue;
	'folders.changeFolderHierarchy': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'folders.changeFolderPosition': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'folders.create': ZohoAnalyticsWorkspaceManagementCreateFolderResponse;
	'folders.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'folders.list': ZohoAnalyticsWorkspaceManagementGetFoldersResponse;
	'folders.makeDefault': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'folders.moveViewsTo': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'folders.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'formulaColumns.copyFormulas': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'formulaColumns.create': ZohoAnalyticsDataModelingSchemaAddFormulaColumnResponse;
	'formulaColumns.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'formulaColumns.getCustomFormulaList': ZohoAnalyticsDataModelingSchemaGetCustomFormulaListResponse;
	'formulaColumns.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'formulas.addAggregate': ZohoAnalyticsDataModelingSchemaAddAggregateFormulaResponse;
	'formulas.deleteAggregate': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'formulas.editAggregate': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'formulas.getAggregateFormulaDependents': ZohoAnalyticsDataModelingSchemaGetAggregateFormulaDependentsResponse;
	'formulas.getAggregateFormulaList': ZohoAnalyticsDataModelingSchemaGetAggregateFormulaListResponse;
	'formulas.getAggregateFormulaValue': ZohoAnalyticsDataModelingSchemaGetAggregateFormulaValueResponse;
	'formulas.getAggregateFormulasInWorkspace': ZohoAnalyticsDataModelingSchemaGetAggregateFormulasInWorkspaceResponse;
	'groups.addGroupMembers': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'groups.create': ZohoAnalyticsUserGroupsCreateGroupResponse;
	'groups.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'groups.getGroupDetails': ZohoAnalyticsUserGroupsGetGroupDetailsResponse;
	'groups.list': ZohoAnalyticsUserGroupsGetGroupsResponse;
	'groups.removeGroupMembers': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'groups.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'importJobs.batchImportExistingTable': ZohoAnalyticsDataOperationsBatchImportSuccessResponse;
	'importJobs.batchImportNewTable': ZohoAnalyticsDataOperationsBatchImportSuccessResponse;
	'importJobs.createImportJobExistingTable': ZohoAnalyticsDataOperationsImportJobCreationResponse;
	'importJobs.createImportJobNewTable': ZohoAnalyticsDataOperationsImportJobCreationResponse;
	'importJobs.getImportJobDetails': ZohoAnalyticsDataOperationsImportJobDetailsResponse;
	'imports.importDataExistingTable': ZohoAnalyticsDataOperationsExistImportSuccessResponse;
	'imports.importDataNewTable': ZohoAnalyticsDataOperationsImportSuccessResponse;
	'linkedWorkspaces.create': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'linkedWorkspaces.getLinkableWorkspaces': ZohoAnalyticsWorkspaceManagementGetLinkableWorkspacesResponse;
	'linkedWorkspaces.getLinkedWorkspaceSyncDetails': ZohoAnalyticsWorkspaceManagementGetLinkedWorkspaceSyncDetailsResponse;
	'linkedWorkspaces.getLinkedWorkspacesForMasterWorkspace': ZohoAnalyticsWorkspaceManagementGetLinkedWorkspacesForMasterWorkspaceResponse;
	'linkedWorkspaces.getLinkedWorkspacesForOrganization': ZohoAnalyticsWorkspaceManagementGetLinkedWorkspacesForOrganizationResponse;
	'linkedWorkspaces.getWorkspaceLinkingCompatibility': ZohoAnalyticsWorkspaceManagementGetWorkspaceLinkingCompatibilityResponse;
	'linkedWorkspaces.linkWorkspaces': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'linkedWorkspaces.unlinkWorkspaces': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'lookups.create': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'lookups.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'organizationResources.listDashboards': ZohoAnalyticsOrgManagementGetOrgDashboardsResponse;
	'organizationResources.listRecentItems': ZohoAnalyticsOrgManagementGetOrgRecentItemsResponse;
	'organizationResources.listWorkspaces': ZohoAnalyticsOrgManagementGetOrgWorkspacesResponse;
	'organizations.getMetaDetails': ZohoAnalyticsOrgManagementGetMetaDetailsResponse;
	'organizations.getResourceDetails': ZohoAnalyticsOrgManagementGetResourceDetailsResponse;
	'organizations.getSubscriptionDetails': ZohoAnalyticsOrgManagementGetSubscriptionDetailsResponse;
	'organizations.list': {
		status?: string | null;
		data?: {
			orgs?: Array<Record<string, ZohoAnalyticsJsonValue>> | null;
		} | null;
	};
	'publishing.createPrivateUrl': ZohoAnalyticsSharePublishCreatePrivateUrlResponse;
	'publishing.getPrivateUrl': ZohoAnalyticsSharePublishGetPrivateUrlResponse;
	'publishing.getPublishConfigurations': ZohoAnalyticsSharePublishGetPublishConfigurationsResponse;
	'publishing.makeViewsPublic': ZohoAnalyticsSharePublishMakeViewsPublicResponse;
	'publishing.removePrivateAccess': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'publishing.removePublicPermission': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'publishing.updatePublishConfigurations': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'queryTables.create': ZohoAnalyticsDataModelingSchemaCreateQueryTableResponse;
	'queryTables.getQueryTableDetails': ZohoAnalyticsDataModelingSchemaGetQueryTableDetailsResponse;
	'queryTables.list': ZohoAnalyticsDataModelingSchemaGetQueryTablesResponse;
	'queryTables.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'reports.create': ZohoAnalyticsReportsDashboardsCreateReportResponse;
	'reports.getReportMetadata': ZohoAnalyticsReportsDashboardsGetReportMetadataResponse;
	'reports.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'roles.createCustom': ZohoAnalyticsUserGroupsCreateCustomRoleResponse;
	'roles.deleteCustom': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'roles.getCustom': ZohoAnalyticsUserGroupsGetCustomRolesResponse;
	'roles.updateCustom': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'rows.create': ZohoAnalyticsDataOperationsAddRowResponse;
	'rows.deleteMany': ZohoAnalyticsDataOperationsDeleteRowsResponse;
	'rows.updateMany': ZohoAnalyticsDataOperationsUpdateRowsResponse;
	'security.getOrgAccessRestrictions': ZohoAnalyticsOrgManagementGetOrgAccessRestrictionsResponse;
	'security.getWorkspaceAccessRestrictions': ZohoAnalyticsOrgManagementGetWorkspaceAccessRestrictionsResponse;
	'security.updateOrgAccessRestrictions': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'security.updateWorkspaceAccessRestrictions': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'shares.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'shares.getSharedDetailsForViews': ZohoAnalyticsSharePublishGetSharedDetailsResponse;
	'shares.getUserPermissions': ZohoAnalyticsSharePublishGetUserPermissionsResponse;
	'shares.getWorkspaceSharedDetails': ZohoAnalyticsSharePublishGetWorkspaceSharedDetailsResponse;
	'shares.shareViews': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'shares.updateSharedDetailsForView': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'slideshows.create': ZohoAnalyticsSharePublishCreateSlideshowResponse;
	'slideshows.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'slideshows.getSlideshowDetails': ZohoAnalyticsSharePublishGetSlideshowDetailsResponse;
	'slideshows.getSlideshowUrl': ZohoAnalyticsSharePublishGetSlideshowUrlResponse;
	'slideshows.list': ZohoAnalyticsSharePublishGetSlideshowsResponse;
	'slideshows.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'tables.create': ZohoAnalyticsDataModelingSchemaCreateTableResponse;
	'tables.getTableMetadata': ZohoAnalyticsDataModelingSchemaGetTableMetadataResponse;
	'tags.addTagToViews': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'tags.addTagsToView': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'tags.create': ZohoAnalyticsViewsManagementCreateTagResponse;
	'tags.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'tags.getTaggedViews': ZohoAnalyticsViewsManagementGetTaggedViewsResponse;
	'tags.getView': ZohoAnalyticsViewsManagementGetViewTagsResponse;
	'tags.list': ZohoAnalyticsViewsManagementGetTagsResponse;
	'tags.removeTagFromViews': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'tags.removeTagsFromView': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'tags.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'trash.deleteTrashView': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'trash.getTrashViews': ZohoAnalyticsViewsManagementGetTrashViewsResponse;
	'trash.restoreTrashView': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'users.changeUserRole': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'users.create': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'users.deActivate': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'users.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'users.getOrgAdmins': ZohoAnalyticsUserGroupsGetOrgAdminsResponse;
	'users.list': ZohoAnalyticsUserGroupsGetUsersResponse;
	'users.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'variables.create': ZohoAnalyticsDataModelingSchemaCreateVariableResponse;
	'variables.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'variables.getVariableDetails': ZohoAnalyticsDataModelingSchemaGetVariableDetailsResponse;
	'variables.list': ZohoAnalyticsDataModelingSchemaGetVariablesResponse;
	'variables.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'viewPreferences.addFavoriteView': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'viewPreferences.removeFavoriteView': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'views.create': ZohoAnalyticsViewsManagementCopyViewsResponse;
	'views.createSimilar': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'views.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'views.getViewDependents': ZohoAnalyticsViewsManagementGetViewDependentsResponse;
	'views.getViewDetails': ZohoAnalyticsViewsManagementGetViewDetailsResponse;
	'views.getViewUrl': ZohoAnalyticsViewsManagementGetViewUrlResponse;
	'views.list': ZohoAnalyticsViewsManagementGetViewsResponse;
	'views.saveAs': ZohoAnalyticsViewsManagementSaveAsViewResponse;
	'views.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspacePreferences.addDefaultWorkspace': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspacePreferences.addFavoriteWorkspace': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspacePreferences.removeDefaultWorkspace': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspacePreferences.removeFavoriteWorkspace': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceUsers.addWorkspaceAdmins': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceUsers.changeWorkspaceUsersRole': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceUsers.changeWorkspaceUsersStatus': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceUsers.create': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceUsers.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspaceUsers.getWorkspaceAdmins': ZohoAnalyticsUserGroupsGetWorkspaceAdminsResponse;
	'workspaceUsers.list': ZohoAnalyticsUserGroupsGetWorkspaceUsersResponse;
	'workspaceUsers.removeWorkspaceAdmins': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.copyWorkspace': ZohoAnalyticsWorkspaceManagementCopyWorkspaceResponse;
	'workspaces.create': ZohoAnalyticsWorkspaceManagementCreateWorkspaceResponse;
	'workspaces.delete': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.exportAsTemplate': FileOutput;
	'workspaces.get': ZohoAnalyticsWorkspaceManagementGetWorkspaceDetailsResponse;
	'workspaces.getWorkspaceSecretKey': ZohoAnalyticsWorkspaceManagementGetWorkspaceSecretKeyResponse;
	'workspaces.update': {
		/** ZohoAnalytics accepted the call; it answered with no body. */
		success: true;
	};
};
