// Generated from Domo's OpenAPI spec (https://github.com/DomoApps/domo-documentation-hub/tree/main/openapi/platform,
// fetched 2026-12-12); domo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DomoJsonValue =
	| null
	| boolean
	| number
	| string
	| DomoJsonValue[]
	| { [key: string]: DomoJsonValue | undefined };

export const DOMO_OPERATION_IDS = [
	'accountTypes.get',
	'accountTypes.list',
	'accounts.create',
	'accounts.delete',
	'accounts.get',
	'accounts.list',
	'accounts.update',
	'activity.list',
	'cards.addDrillView',
	'cards.createChart',
	'cards.get',
	'cards.getChartDefinition',
	'cards.getDrillProperties',
	'cards.list',
	'cards.updateChartDefinition',
	'datasetPolicies.create',
	'datasetPolicies.delete',
	'datasetPolicies.get',
	'datasetPolicies.list',
	'datasetPolicies.update',
	'datasets.create',
	'datasets.delete',
	'datasets.exportCsv',
	'datasets.get',
	'datasets.importCsv',
	'datasets.list',
	'datasets.query',
	'datasets.update',
	'groupUsers.add',
	'groupUsers.list',
	'groupUsers.remove',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'jsonDatasets.create',
	'jsonDatasets.importRows',
	'pageCollections.create',
	'pageCollections.delete',
	'pageCollections.list',
	'pageCollections.update',
	'pages.create',
	'pages.delete',
	'pages.get',
	'pages.list',
	'pages.update',
	'projectLists.create',
	'projectLists.delete',
	'projectLists.get',
	'projectLists.list',
	'projectLists.update',
	'projectMembers.list',
	'projectMembers.update',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'streamExecutions.abort',
	'streamExecutions.commit',
	'streamExecutions.create',
	'streamExecutions.get',
	'streamExecutions.list',
	'streamExecutions.uploadPart',
	'streams.create',
	'streams.delete',
	'streams.get',
	'streams.list',
	'streams.search',
	'streams.update',
	'taskAttachments.delete',
	'taskAttachments.list',
	'tasks.create',
	'tasks.get',
	'tasks.list',
	'tasks.listByList',
	'tasks.update',
	'users.create',
	'users.get',
	'users.list',
	'users.update',
] as const;

export type DomoOperationId = (typeof DOMO_OPERATION_IDS)[number];

export type DomoCardsCalculatedFieldInput = {
	formula?: string | null;
	id?: string | null;
	name?: string | null;
	saveToDataSet?: boolean | null;
};

export type DomoCardsColumnFormatInput = {
	alignment?: string | null;
	commas?: boolean | null;
	currency?: string | null;
	dateFormat?: string | null;
	format?: string | null;
	percent?: boolean | null;
	percentMultiplied?: boolean | null;
	precision?: number | null;
	style?: string | null;
	tableColumn?: DomoCardsTableColumnNullableInput;
	type?: string | null;
};

export type DomoCardsColumnFormatNullableInput =
	DomoCardsColumnFormatInput | null;

export type DomoCardsComponentInput = {
	columns?: Array<DomoCardsDataSetColumnInput> | null;
	dateGrain?: DomoCardsDateGrainNullableInput;
	dateRangeFilter?: DomoCardsDateRangeFilterNullableInput;
	distinct?: boolean | null;
	filters?: Array<DomoCardsFilterInput> | null;
	fiscal?: boolean | null;
	groupBy?: Array<DomoCardsDataSetColumnInput> | null;
	limit?: number | null;
	offset?: number | null;
	orderBy?: Array<DomoCardsDataSetColumnInput> | null;
	projection?: boolean | null;
};

export type DomoCardsComponentNullableInput = DomoCardsComponentInput | null;

export type DomoCardsConditionalFormatInput = {
	condition?: DomoCardsFilterNullableInput;
	format?: DomoCardsFormatNullableInput;
	savedToDataSet?: boolean | null;
};

export type DomoCardsDataSetColumnInput = {
	aggregation?: string | null;
	alias?: string | null;
	calendar?: boolean | null;
	column?: string | null;
	format?: DomoCardsColumnFormatNullableInput;
	mapping?: string | null;
	order?: 'ASCENDING' | 'DESCENDING' | null;
};

export type DomoCardsDateGrainInput = {
	column?: string | null;
	dateTimeElement?: string | null;
};

export type DomoCardsDateGrainNullableInput = DomoCardsDateGrainInput | null;

export type DomoCardsDateRangeFilterInput = DomoCardsQueryFilterInput & {
	field?: string | null;
	from?: number | null;
	not?: boolean | null;
	to?: number | null;
};

export type DomoCardsDateRangeFilterNullableInput =
	DomoCardsDateRangeFilterInput | null;

export type DomoCardsFilterInput = {
	column?: string | null;
	operand?: string | null;
	values?: Array<string> | null;
};

export type DomoCardsFilterNullableInput = DomoCardsFilterInput | null;

export type DomoCardsFormatInput = {
	applyToRow?: boolean | null;
	color?: string | null;
	textColor?: string | null;
	textStyle?: string | null;
};

export type DomoCardsFormatNullableInput = DomoCardsFormatInput | null;

export type DomoCardsQueryFilterInput = {
	filterType: string;
};

export type DomoCardsQuickFilterInput = {
	column?: string | null;
	name?: string | null;
	operator?: string | null;
	type?: string | null;
	values?: Array<string> | null;
};

export type DomoCardsTableColumnInput = {
	aggregation?: string | null;
	hideSubtotal?: boolean | null;
	hideTotal?: boolean | null;
	percentOfTotal?: boolean | null;
	width?: number | null;
};

export type DomoCardsTableColumnNullableInput =
	DomoCardsTableColumnInput | null;

export type DomoDatasetDataSourceListOrderByInput =
	| 'name'
	| 'nameDescending'
	| 'lastTouched'
	| 'lastTouchedAscending'
	| 'lastUpdated'
	| 'lastUpdatedAscending'
	| 'createdAt'
	| 'createdAtAscending'
	| 'cardCount'
	| 'cardCountAscending'
	| 'cardViewCount'
	| 'cardViewCountAscending'
	| 'errorState'
	| 'errorStateDescending'
	| 'dataSourceId';

export type DomoCardsCalculatedField = {
	formula?: string | null;
	id?: string | null;
	name?: string | null;
	saveToDataSet?: boolean | null;
};

export type DomoCardsCardDefinition = {
	calculatedFields?: Array<DomoCardsCalculatedField> | null;
	chartBody?: DomoCardsComponentNullable | null;
	chartType?: string | null;
	chartVersion?: string | null;
	conditionalFormats?: Array<DomoCardsConditionalFormat> | null;
	dataSetId?: string | null;
	description?: string | null;
	goal?: number | null;
	metadataOverrides?: Record<string, string> | null;
	preferredFullHeight?: number | null;
	preferredFullWidth?: number | null;
	quickFilters?: Array<DomoCardsQuickFilter> | null;
	summaryNumber?: DomoCardsComponentNullable | null;
	title?: string | null;
	urn?: string | null;
};

export type DomoCardsCardSummary = {
	cardTitle?: string | null;
	cardUrn?: string | null;
	lastModified?: number | null;
	ownerId?: number | null;
	ownerName?: string | null;
	pages?: Array<number> | null;
	type?: string | null;
};

export type DomoCardsCardSummaryForList = {
	cardTitle?: string | null;
	cardUrn?: string | null;
	lastModified?: number | null;
	pages?: Array<number> | null;
	type?: string | null;
};

export type DomoCardsCardSummaryList = {
	cards?: Array<DomoCardsCardSummaryForList> | null;
	totalCardCount?: number | null;
};

export type DomoCardsColumnFormat = {
	alignment?: string | null;
	commas?: boolean | null;
	currency?: string | null;
	dateFormat?: string | null;
	format?: string | null;
	percent?: boolean | null;
	percentMultiplied?: boolean | null;
	precision?: number | null;
	style?: string | null;
	tableColumn?: DomoCardsTableColumnNullable | null;
	type?: string | null;
};

export type DomoCardsColumnFormatNullable = DomoCardsColumnFormat | null;

export type DomoCardsComponent = {
	columns?: Array<DomoCardsDataSetColumn> | null;
	dateGrain?: DomoCardsDateGrainNullable | null;
	dateRangeFilter?: DomoCardsDateRangeFilterNullable | null;
	distinct?: boolean | null;
	filters?: Array<DomoCardsFilter> | null;
	fiscal?: boolean | null;
	groupBy?: Array<DomoCardsDataSetColumn> | null;
	limit?: number | null;
	offset?: number | null;
	orderBy?: Array<DomoCardsDataSetColumn> | null;
	projection?: boolean | null;
};

export type DomoCardsComponentNullable = DomoCardsComponent | null;

export type DomoCardsConditionalFormat = {
	condition?: DomoCardsFilterNullable | null;
	format?: DomoCardsFormatNullable | null;
	savedToDataSet?: boolean | null;
};

export type DomoCardsDataSetColumn = {
	aggregation?: string | null;
	alias?: string | null;
	calendar?: boolean | null;
	column?: string | null;
	format?: DomoCardsColumnFormatNullable | null;
	mapping?: string | null;
	order?: string | null;
};

export type DomoCardsDateGrain = {
	column?: string | null;
	dateTimeElement?: string | null;
};

export type DomoCardsDateGrainNullable = DomoCardsDateGrain | null;

export type DomoCardsDateRangeFilter = DomoCardsQueryFilter & {
	field?: string | null;
	from?: number | null;
	not?: boolean | null;
	to?: number | null;
};

export type DomoCardsDateRangeFilterNullable = DomoCardsDateRangeFilter | null;

export type DomoCardsDrillPathProperties = {
	allowTableDrill?: boolean | null;
	drillOrder?: Array<string> | null;
};

export type DomoCardsFilter = {
	column?: string | null;
	operand?: string | null;
	values?: Array<string> | null;
};

export type DomoCardsFilterNullable = DomoCardsFilter | null;

export type DomoCardsFormat = {
	applyToRow?: boolean | null;
	color?: string | null;
	textColor?: string | null;
	textStyle?: string | null;
};

export type DomoCardsFormatNullable = DomoCardsFormat | null;

export type DomoCardsQueryFilter = {
	filterType?: string | null;
};

export type DomoCardsQuickFilter = {
	column?: string | null;
	name?: string | null;
	operator?: string | null;
	type?: string | null;
	values?: Array<string> | null;
};

export type DomoCardsTableColumn = {
	aggregation?: string | null;
	hideSubtotal?: boolean | null;
	hideTotal?: boolean | null;
	percentOfTotal?: boolean | null;
	width?: number | null;
};

export type DomoCardsTableColumnNullable = DomoCardsTableColumn | null;

export type DomoOperationInputs = {
	'accountTypes.get': {
		/** The ID of the Account Type */
		accountTypeId: string;
	};
	'accountTypes.list': {
		/** The number of Account Types to return in the list. The default is 50 and the maximum is 500. */
		limit?: number;
		/** The offset of the Account Types to begin list of Account Types within the response. */
		offset?: number;
	};
	'accounts.create': {
		name?: string;
		type?: {
			id?: string;
			/** Connector-specific settings accepted by the selected account type. */
			properties?: {
				password?: string;
				authenticateBy?: string;
				url?: string;
				username?: string;
			};
		};
	};
	'accounts.delete': {
		/** The ID of the Account */
		accountId: string;
	};
	'accounts.get': {
		/** The ID of the Account */
		accountId: string;
	};
	'accounts.list': {
		/** The number of Accounts to return in the list. The default is 50 and the maximum is 500. */
		limit?: number;
		/** The offset of Accounts to begin the list of Accounts within the response. */
		offset?: number;
	};
	'accounts.update': {
		/** The ID of the Account */
		accountId: string;
		name?: string;
		type?: {
			id: string;
			/** Connector-specific settings accepted by the selected account type. */
			properties?: {
				password?: string;
				authenticateBy?: string;
				url?: string;
				username?: string;
			};
		};
	};
	'activity.list': {
		/** The Id of the user */
		user?: string;
		/** The start time(milliseconds) of when you want to receive log events */
		start: number;
		/** The end time(milliseconds) of when you want to receive log events */
		end?: number;
		/** The maximum number of events you want to retrieve(default is 50, maximum of 1000) */
		limit?: number;
		/** The offset location of events you retrieve(default is 0) */
		offset?: number;
	};
	'cards.addDrillView': {
		/** ID of Card */
		cardUrn: string;
		calculatedFields?: Array<DomoCardsCalculatedFieldInput> | null;
		chartBody?: DomoCardsComponentNullableInput;
		chartType?: string | null;
		chartVersion?: string | null;
		conditionalFormats?: Array<DomoCardsConditionalFormatInput> | null;
		dataSetId?: string | null;
		description?: string | null;
		goal?: number | null;
		metadataOverrides?: Record<string, string> | null;
		preferredFullHeight?: number | null;
		preferredFullWidth?: number | null;
		quickFilters?: Array<DomoCardsQuickFilterInput> | null;
		summaryNumber?: DomoCardsComponentNullableInput;
		title?: string | null;
		urn?: string | null;
	};
	'cards.createChart': {
		/** ID of Page (Dashboard) to insert the newly created Card */
		pageId?: number;
		calculatedFields?: Array<DomoCardsCalculatedFieldInput> | null;
		chartBody?: DomoCardsComponentNullableInput;
		chartType?: string | null;
		chartVersion?: string | null;
		conditionalFormats?: Array<DomoCardsConditionalFormatInput> | null;
		dataSetId?: string | null;
		description?: string | null;
		goal?: number | null;
		metadataOverrides?: Record<string, string> | null;
		preferredFullHeight?: number | null;
		preferredFullWidth?: number | null;
		quickFilters?: Array<DomoCardsQuickFilterInput> | null;
		summaryNumber?: DomoCardsComponentNullableInput;
		title?: string | null;
		urn?: string | null;
	};
	'cards.get': {
		/** ID of Card */
		cardUrn: string;
	};
	'cards.getChartDefinition': {
		/** ID of Card */
		cardUrn: string;
	};
	'cards.getDrillProperties': {
		/** ID of Card */
		cardUrn: string;
	};
	'cards.list': {
		/** Maximum count of Cards to be returned */
		limit?: number;
		/** Offset of Cards to skip before returning */
		offset?: number;
	};
	'cards.updateChartDefinition': {
		/** ID of Card */
		cardUrn: string;
		calculatedFields?: Array<DomoCardsCalculatedFieldInput> | null;
		chartBody?: DomoCardsComponentNullableInput;
		chartType?: string | null;
		chartVersion?: string | null;
		conditionalFormats?: Array<DomoCardsConditionalFormatInput> | null;
		dataSetId?: string | null;
		description?: string | null;
		goal?: number | null;
		metadataOverrides?: Record<string, string> | null;
		preferredFullHeight?: number | null;
		preferredFullWidth?: number | null;
		quickFilters?: Array<DomoCardsQuickFilterInput> | null;
		summaryNumber?: DomoCardsComponentNullableInput;
		title?: string | null;
		urn?: string | null;
	};
	'datasetPolicies.create': {
		datasetId: string;
		/** Name of the Policy */
		name: string;
		filters: Array<{
			/** Name of the column to filter on */
			column: string;
			/** Values to filter on */
			values: Array<string>;
			/** Matching operator (EQUALS) */
			operator: string;
			/** Determines if NOT is applied to the filter operation */
			not?: boolean;
		}>;
		/** List of user IDs the policy applies to */
		users?: Array<number>;
		/** List of group IDs the policy applies to */
		groups?: Array<number>;
		/** Type of policy (user or system) */
		type?: string;
	};
	'datasetPolicies.delete': {
		datasetId: string;
		pdpId: string;
	};
	'datasetPolicies.get': {
		datasetId: string;
		pdpId: string;
	};
	'datasetPolicies.list': {
		datasetId: string;
	};
	'datasetPolicies.update': {
		datasetId: string;
		pdpId: string;
		name?: string;
		filters?: Array<{
			/** Name of the column to filter on */
			column?: string;
			/** Values to filter on */
			values?: Array<string>;
			/** Matching operator (EQUALS) */
			operator?: string;
			/** Determines if NOT is applied to the filter operation */
			not?: boolean;
		}>;
		/** Type of policy (user or system) */
		type?: string;
		/** List of user IDs the policy applies to */
		users?: Array<number>;
		/** List of group IDs the policy applies to */
		groups?: Array<number>;
	};
	'datasets.create': {
		/** Name of the DataSet to create */
		name: string;
		/** Description of DataSet to create */
		description?: string;
		/** The current schema associated with this DataSet */
		schema: {
			/** Array of columns in the DataSet */
			columns: Array<{
				/** Column type in the DataSet schema. Valid types are `STRING`, `DECIMAL`, `LONG`, `DOUBLE`, `DATE`, and `DATETIME` */
				type: string;
				/** Column name in the DataSet schema */
				name: string;
			}>;
		};
	};
	'datasets.delete': {
		datasetId: string;
	};
	'datasets.exportCsv': {
		datasetId: string;
		/** Include table header row */
		includeHeader?: boolean;
		/** The filename of the exported csv */
		fileName?: string;
	};
	'datasets.get': {
		datasetId: string;
	};
	'datasets.importCsv': {
		datasetId: string;
		/** Specifies how the data import should update the DataSet. Defaults to `REPLACE` if not specified. Case-sensitive; must be uppercase. Falls back to REPLACE if given an invalid value. */
		updateMethod?: 'REPLACE' | 'APPEND';
		/** CSV data according to RFC 4180 format. */
		csv: string;
	};
	'datasets.list': {
		/** The amount of DataSets to return in the list. The default is 50 and the maximum is 50. */
		limit?: number;
		/** The offset of the DataSet ID to begin list of users within the response. */
		offset?: number;
		/** The order to return the DataSets in. */
		sort?: DomoDatasetDataSourceListOrderByInput;
		/** If included, will limit the list of DataSets to those with names that contain the string passed in. `nameLike` is case insensitive. */
		nameLike?: string;
	};
	'datasets.query': {
		datasetId: string;
		sql: string;
	};
	'datasets.update': {
		datasetId: string;
		/** Name of the DataSet to update */
		name?: string;
		/** Description of DataSet to update */
		description?: string;
		pdpEnabled?: boolean;
		/** The current schema associated with this DataSet */
		schema?: {
			/** Array of columns in the DataSet */
			columns?: Array<{
				/** Column name in the DataSet schema */
				name?: string;
				/** Column type in the DataSet schema. Valid types are `STRING`, `DECIMAL`, `LONG`, `DOUBLE`, `DATE`, and `DATETIME`. */
				type?: string;
			}>;
		};
	};
	'groupUsers.add': {
		groupId: string;
		userId: string;
	};
	'groupUsers.list': {
		groupId: string;
		/** The amount of groups to return in the list. The default is 50 and the maximum is 500. */
		limit?: string;
		/** The offset of the group ID to begin list of groups within the response. */
		offset?: string;
	};
	'groupUsers.remove': {
		groupId: string;
		userId: string;
	};
	'groups.create': {
		/** The name of the group */
		name: string;
	};
	'groups.delete': {
		groupId: string;
	};
	'groups.get': {
		groupId: string;
	};
	'groups.list': {
		/** The amount of groups to return in the list. The default is 50 and the maximum is 500. */
		limit?: number;
		/** The offset of the group ID to begin list of groups within the response. */
		offset?: number;
	};
	'groups.update': {
		groupId: string;
		/** The name of the group */
		name?: string;
		/** If the group is active */
		active?: boolean;
	};
	'jsonDatasets.create': {
		name: string;
		description?: string;
	};
	'jsonDatasets.importRows': {
		/** The ID of the DataSet to import the data into */
		datasetId: string;
		/** Specifies how the data import should update the DataSet. Defaults to `REPLACE` if not specified. If set to `APPEND`, the schema must match the existing schema. Case-sensitive; must be uppercase. Falls back to REPLACE if given an invalid value. */
		updateMethod?: 'REPLACE' | 'APPEND';
		rows: Array<Record<string, DomoJsonValue>>;
	};
	'pageCollections.create': {
		/** ID of page that contains the page collection */
		pageId: number;
		title?: string;
		description?: string;
		cardIds?: Array<number>;
	};
	'pageCollections.delete': {
		pageId: number;
		pageCollectionId: number;
	};
	'pageCollections.list': {
		/** ID of page that contains the page collection */
		pageId: number;
	};
	'pageCollections.update': {
		pageId: number;
		pageCollectionId: number;
		/** Page collection's name displayed above the set of cards */
		title?: string;
		/** Additional text within the page collection */
		description?: string;
		/** IDs provided will add or remove cards that are not a part of a page collection */
		cardIds?: Array<number>;
	};
	'pages.create': {
		/** The name of the page */
		name?: string;
		/** If provided, the page will be created as a subpage to the page provided */
		parentId?: number;
		/** will restrict other users the ability to make edits to page or its content - the default value is false */
		locked?: boolean;
		/** The IDs of all cards to be added to the page */
		cardIds?: Array<number>;
		/** Determines the access given to both individual users or groups within Domo */
		visibility?: {
			/** The IDs of users that will be given access to view the page */
			userIds?: Array<number>;
			/** The IDs of groups that will be given access to view the page */
			groupIds?: Array<number>;
		};
	};
	'pages.delete': {
		/** The ID of the page */
		pageId: string;
	};
	'pages.get': {
		/** The ID of the page */
		pageId: string;
	};
	'pages.list': {
		/** The amount of pages to return in the list. The default is 50 and the maximum is 500. */
		limit?: number;
		/** The offset of the page ID to begin list of pages within the response. */
		offset?: number;
	};
	'pages.update': {
		/** The ID of the page */
		pageId: string;
		/** Will update the name of the page */
		name?: string;
		/** Will update the owners of the page */
		owners?: Array<{
			id?: number;
			type?: string;
			displayName?: string;
		}>;
		/** If provided, will either make the page a subpage or simply move the subpage to become a child of a different parent page */
		parentId?: number;
		/** Will restrict access to edit page */
		locked?: boolean;
		/** Collections cannot be added or removed but the order can be updated based on the order of IDs provided in the argument */
		collectionIds?: Array<number>;
		/** IDs provided will add or remove cards that are not a part of a page collection */
		cardIds?: Array<number>;
		/** Shares pages with users or groups */
		visibility?: {
			/** IDs provided will share page with associated users */
			userIds?: Array<number>;
			/** IDs provided will share page with associated groups */
			groupIds?: Array<number>;
		};
	};
	'projectLists.create': {
		/** The ID of the project */
		projectId: string;
		name?: string;
		type?: string;
		index?: number;
	};
	'projectLists.delete': {
		/** The ID of the project */
		projectId: string;
		/** The ID of the list */
		listId: string;
	};
	'projectLists.get': {
		/** The ID of the project */
		projectId: string;
		/** The ID of the list */
		listId: string;
	};
	'projectLists.list': {
		/** The ID of the project */
		projectId: string;
	};
	'projectLists.update': {
		/** The ID of the project */
		projectId: string;
		/** The ID of the list */
		listId: string;
		name?: string;
		type?: string;
		index?: number;
	};
	'projectMembers.list': {
		/** The ID of the project */
		projectId: string;
	};
	'projectMembers.update': {
		/** The ID of the project */
		projectId: string;
		members: Array<number>;
	};
	'projects.create': {
		/** Description of the project */
		description?: string;
		/** Due date of the project */
		dueDate?: string;
		name?: string;
		members?: Array<number>;
		public?: string;
	};
	'projects.delete': {
		/** ID of the project */
		projectId: string;
	};
	'projects.get': {
		/** ID of the project */
		projectId: string;
	};
	'projects.list': Record<string, never>;
	'projects.update': {
		/** ID of the project */
		projectId: string;
		/** Updates whether or not the project is publicly available to Domo users */
		public?: boolean;
		/** Updates the description of the project */
		description?: string;
		/** Updates the due date of the project */
		dueDate?: string;
		name?: string;
	};
	'streamExecutions.abort': {
		/** The ID of the Stream of data being imported into a DataSet */
		streamId: number;
		/** The ID of the Stream execution within the Stream, if no Stream execution ID is provided, the current Stream execution will be aborted */
		executionId: number;
	};
	'streamExecutions.commit': {
		/** The ID of the Stream of data being imported into a DataSet */
		streamId: number;
		/** The ID of the Stream execution within the Stream */
		executionId: number;
	};
	'streamExecutions.create': {
		/** The ID of the Stream */
		streamId: number;
	};
	'streamExecutions.get': {
		/** The ID of the Stream of data being imported into a DataSet */
		streamId: number;
		/** The ID of the Stream execution within the Stream */
		executionId: number;
	};
	'streamExecutions.list': {
		/** The ID of the Stream */
		streamId: number;
		/** The amount of Stream to return in the list. The default is 50 and the maximum is 500. */
		limit?: number;
		/** The offset of the Stream ID to begin list of users within the response. */
		offset?: number;
	};
	'streamExecutions.uploadPart': {
		/** The ID of the Stream of data being imported into a DataSet */
		streamId: number;
		/** The ID of the Stream execution within the Stream */
		executionId: number;
		/** The ID of the data part being used to upload a subset of data within the Stream execution */
		partId: number;
		/** CSV rows in the dataset column order. */
		csv: string;
	};
	'streams.create': {
		/** The Dataset object to be created with the Stream */
		dataSet: {
			name?: string;
			description?: string;
			schema?: {
				columns?: Array<{
					type?: string;
					name?: string;
				}>;
			};
		};
		/** The data import behavior: "APPEND" or "REPLACE" */
		updateMethod?: string;
		/** `keyColumnNames` defines the upsert key for upsert Datasets. */
		keyColumnNames?: Array<string>;
	};
	'streams.delete': {
		/** The ID of the Stream */
		streamId: number;
	};
	'streams.get': {
		/** The ID of the Stream */
		streamId: number;
		/** Return desired fields: {all} or {id, dataset, updateMethod, createdAt, or modifiedAt} */
		fields?: string;
	};
	'streams.list': {
		/** The amount of Stream to return in the list. The default is 50 and the maximum is 500. */
		limit?: number;
		/** The offset of the Stream ID to begin list of users within the response. */
		offset?: number;
	};
	'streams.search': {
		/** The search qualifiers to search by available qualifiers: dataSource.id or dataSource.owner.id */
		q: string;
		/** Return desired fields: {all} or {id, dataset, updateMethod, createdAt, or modifiedAt} */
		fields?: string;
	};
	'streams.update': {
		/** The ID of the Stream */
		streamId: number;
		updateMethod?: string;
	};
	'taskAttachments.delete': {
		/** The ID of the project that the attachment belongs to */
		projectId: string;
		/** The ID of the task that the attachment belongs to */
		taskId: string;
		/** The ID of the attachment to be deleted */
		attachmentId: string;
	};
	'taskAttachments.list': {
		/** The ID of the project */
		projectId: string;
		/** The ID of the list */
		listId: string;
		/** The ID of the task */
		taskId: string;
	};
	'tasks.create': {
		/** The ID of the project */
		projectId: string;
		/** The ID of the list */
		listId: string;
		/** The maximum amount of results to return (defaults to 10 with a maximum of 50) */
		OFFSET?: number;
		/** The number of records to offset from the beginning of the result list (defaults to 0) */
		LIMIT?: number;
		/** An optional description of the task */
		description?: string;
		/** The date the task is expected to be completed */
		dueDate?: string;
		/** The ID of the Domo user that owns the task */
		ownedBy?: number;
		id?: string;
		projectListId?: string;
		taskName?: string;
		priority?: number;
		contributors?: Array<number>;
		tags?: Array<Record<string, DomoJsonValue>>;
		archived?: boolean;
	};
	'tasks.get': {
		/** The ID of the project */
		projectId: string;
		/** The ID of the list */
		listId: string;
		/** The ID of the task */
		taskId: string;
	};
	'tasks.list': {
		/** The ID of the project */
		projectId: string;
		/** The maximum amount of results to return (defaults to 10 with a maximum of 50) */
		OFFSET?: number;
		/** he number of records to offset from the beginning of the result list (defaults to 0) */
		LIMIT?: number;
	};
	'tasks.listByList': {
		/** The ID of the project */
		projectId: string;
		/** The ID of the list */
		listId: string;
		/** The maximum amount of results to return (defaults to 10 with a maximum of 50) */
		OFFSET?: number;
		/** The number of records to offset from the beginning of the result list (defaults to 0) */
		LIMIT?: number;
	};
	'tasks.update': {
		/** The ID of the project */
		projectId: string;
		/** The ID of the list */
		listId: string;
		/** The ID of the task */
		taskId: string;
		/** An optional description of the task */
		description?: string;
		/** The date the task is expected to be completed */
		dueDate?: string;
		/** The ID of the Domo user that owns the task */
		ownedBy?: string;
		id?: string;
		projectListId?: string;
		taskName?: string;
		priority?: number;
		contributors?: Array<number>;
		tags?: Array<Record<string, DomoJsonValue>>;
		archived?: boolean;
	};
	'users.create': {
		/** Send an email invite to created user */
		sendInvite?: boolean;
		title?: string;
		email?: string;
		alternateEmail?: string;
		role?: string;
		phone?: string;
		name?: string;
		location?: string;
		timezone?: string;
		locale?: string;
		employeeNumber?: number;
	};
	'users.get': {
		/** The ID of the user */
		id: string;
	};
	'users.list': {
		/** The amount of users to return in the list. The default is 50 and the maximum is 500. */
		limit?: number;
		/** The offset of the user ID to begin list of users within the response. */
		offset?: number;
	};
	'users.update': {
		/** The ID of the user */
		id: string;
		/** The ID of the system role of the user */
		roled?: number;
		/** User's job title */
		title?: string;
		/** User's secondary email in profile */
		alternateEmail?: string;
		/** Primary phone number of user */
		phone?: string;
		/** Free text that can be used to define office location (e.g. City, State, Country) */
		location?: string;
		/** Time zone used to display to user the system times throughout Domo application */
		timezone?: string;
		/** Locale used to display to user the system settings throughout Domo application */
		locale?: string;
		/** Employee number within company */
		employeeNumber?: string;
		email?: string;
		role?: string;
		name?: string;
	};
};

export type DomoOperationOutputs = {
	'accountTypes.get': {
		id?: string | null;
		name?: string | null;
		_templates?: {
			default?: {
				title?: string | null;
				contentType?: string | null;
				method?: string | null;
				key?: string | null;
				properties?: Array<{
					name?: string | null;
					prompt?: string | null;
					required?: boolean | null;
				}> | null;
			} | null;
		} | null;
	};
	'accountTypes.list': Array<{
		id?: string | null;
		name?: string | null;
	}>;
	'accounts.create': {
		id?: string | null;
		name?: string | null;
		valid?: boolean | null;
		type?: {
			id?: string | null;
			properties?: Record<string, DomoJsonValue> | null;
		} | null;
	};
	'accounts.delete': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'accounts.get': {
		id?: string | null;
		name?: string | null;
		valid?: boolean | null;
		type?: {
			id?: string | null;
			properties?: Record<string, DomoJsonValue> | null;
		} | null;
	};
	'accounts.list': {
		id?: string | null;
		name?: string | null;
		valid?: boolean | null;
		type?: {
			id?: string | null;
			properties?: Record<string, DomoJsonValue> | null;
		} | null;
	};
	'accounts.update': {
		id?: string | null;
		name?: string | null;
		valid?: boolean | null;
		type?: {
			id?: string | null;
			properties?: Record<string, DomoJsonValue> | null;
		} | null;
	};
	'activity.list': {
		actionType?: string | null;
		actorId?: number | null;
		actorName?: string | null;
		additionalComment?: string | null;
		browserDetails?: string | null;
		device?: string | null;
		eventText?: string | null;
		ipAddress?: string | null;
		objectId?: string | null;
		objectName?: string | null;
		objectType?: string | null;
		time?: string | null;
		userId?: string | null;
		userName?: string | null;
		userType?: string | null;
	};
	'cards.addDrillView': DomoCardsCardDefinition;
	'cards.createChart': DomoCardsCardDefinition;
	'cards.get': DomoCardsCardSummary;
	'cards.getChartDefinition': DomoCardsCardDefinition;
	'cards.getDrillProperties': DomoCardsDrillPathProperties;
	'cards.list': DomoCardsCardSummaryList;
	'cards.updateChartDefinition': DomoCardsCardDefinition;
	'datasetPolicies.create': {
		id?: number | null;
		type?: string | null;
		name?: string | null;
		filters?: Array<{
			column?: string | null;
			values?: Array<string> | null;
			operator?: string | null;
			not?: boolean | null;
		}> | null;
		users?: Array<number> | null;
		groups?: Array<Record<string, DomoJsonValue>> | null;
	};
	'datasetPolicies.delete': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'datasetPolicies.get': {
		id?: number | null;
		type?: string | null;
		name?: string | null;
		filters?: Array<{
			column?: string | null;
			values?: Array<string> | null;
			operator?: string | null;
			not?: boolean | null;
		}> | null;
		users?: Array<number> | null;
		groups?: Array<Record<string, DomoJsonValue>> | null;
	};
	'datasetPolicies.list': Array<{
		id?: number | null;
		type?: string | null;
		name?: string | null;
		filters?: Array<{
			column?: string | null;
			values?: Array<string> | null;
			operator?: string | null;
			not?: boolean | null;
		}> | null;
		users?: Array<number> | null;
		groups?: Array<Record<string, DomoJsonValue>> | null;
	}>;
	'datasetPolicies.update': {
		id?: number | null;
		type?: string | null;
		name?: string | null;
		filters?: Array<{
			column?: string | null;
			values?: Array<string> | null;
			operator?: string | null;
			not?: boolean | null;
		}> | null;
		users?: Array<number> | null;
		groups?: Array<number> | null;
	};
	'datasets.create': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		rows?: number | null;
		columns?: number | null;
		schema?: {
			columns?: Array<{
				type?: string | null;
				name?: string | null;
			}> | null;
		} | null;
		owner?: {
			id?: number | null;
			name?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	};
	'datasets.delete':
		| DomoJsonValue
		| {
				/** Domo accepted the call; it answered with no body. */ success: true;
		  };
	'datasets.exportCsv': {
		/** The response body as text. */
		text: string;
		/** The content type Domo answered with. */
		contentType: string | null;
	};
	'datasets.get': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		rows?: number | null;
		columns?: number | null;
		schema?: {
			columns?: Array<{
				type?: string | null;
				name?: string | null;
			}> | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		pdpEnabled?: boolean | null;
		policies?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
			filters?: Array<{
				column?: string | null;
				values?: Array<string> | null;
				operator?: string | null;
				not?: boolean | null;
			}> | null;
			users?: Array<number> | null;
			groups?: Array<Record<string, DomoJsonValue>> | null;
		}> | null;
	};
	'datasets.importCsv': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'datasets.list': Array<{
		id?: string | null;
		name?: string | null;
		rows?: number | null;
		columns?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		description?: string | null;
	}>;
	'datasets.query': {
		datasource?: string | null;
		columns?: Array<string> | null;
		metadata?: Array<{
			type?: string | null;
			dataSourceId?: string | null;
			maxLength?: number | null;
			minLength?: number | null;
			periodIndex?: number | null;
		}> | null;
		rows?: Array<Array<DomoJsonValue>> | null;
		numRows?: number | null;
		numColumns?: number | null;
		fromcache?: boolean | null;
	};
	'datasets.update': {
		id?: string | null;
		name?: string | null;
		description?: string | null;
		rows?: number | null;
		columns?: number | null;
		schema?: {
			columns?: Array<{
				type?: string | null;
				name?: string | null;
			}> | null;
		} | null;
		owner?: {
			id?: number | null;
			name?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		pdpEnabled?: boolean | null;
		policies?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
			filters?: Array<{
				column?: string | null;
				values?: Array<string> | null;
				operator?: string | null;
				not?: boolean | null;
			}> | null;
			users?: Array<number> | null;
			groups?: Array<Record<string, DomoJsonValue>> | null;
		}> | null;
	};
	'groupUsers.add': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'groupUsers.list': Array<number>;
	'groupUsers.remove': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'groups.create': {
		id?: number | null;
		name?: string | null;
		active?: boolean | null;
		creatorId?: string | null;
		default?: boolean | null;
	};
	'groups.delete': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': {
		active?: boolean | null;
		id?: number | null;
		memberCount?: number | null;
		name?: string | null;
	};
	'groups.list': Array<{
		default?: boolean | null;
		id?: number | null;
		memberCount?: number | null;
		name?: string | null;
	}>;
	'groups.update': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'jsonDatasets.create': {
		/** The DataSet id */
		id?: string | null;
		/** The DataSet name */
		name?: string | null;
		/** The description of the DataSet */
		description?: string | null;
		rows?: number | null;
		columns?: number | null;
		owner?: {
			id?: number | null;
			name?: string | null;
		} | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		/** Personalized Data Permissions enabled */
		pdpEnabled?: boolean | null;
		policies?: Array<{
			id?: number | null;
			type?: string | null;
			name?: string | null;
			filters?: Array<Record<string, DomoJsonValue>> | null;
			users?: Array<Record<string, DomoJsonValue>> | null;
			virtualUsers?: Array<Record<string, DomoJsonValue>> | null;
			groups?: Array<Record<string, DomoJsonValue>> | null;
		}> | null;
	};
	'jsonDatasets.importRows': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'pageCollections.create': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'pageCollections.delete': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'pageCollections.list': Array<{
		id?: number | null;
		title?: string | null;
		description?: string | null;
		cardIds?: Array<number> | null;
	}>;
	'pageCollections.update': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'pages.create': {
		id?: number | null;
		parentId?: number | null;
		owners?: Array<{
			id?: number | null;
			type?: string | null;
			displayName?: string | null;
		}> | null;
		name?: string | null;
		locked?: boolean | null;
		cardIds?: Array<number> | null;
		visibility?: {
			userIds?: Array<number> | null;
			groupIds?: Array<number> | null;
		} | null;
	};
	'pages.delete': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'pages.get': {
		/** The ID of the page */
		id?: number | null;
		/** The ID of the page that is higher in organizational hierarchy */
		parentId?: number | null;
		/** The name of the page */
		name?: string | null;
		/** Determines whether users (besides the page owner) can make updates to page or its content - the default value is false */
		locked?: boolean | null;
		/** The IDs of collections within a page */
		collectionIds?: Array<number> | null;
		/** The ID of all cards contained within the page */
		cardIds?: Array<number> | null;
		/** Determines the access given to both individual users or groups within Domo */
		visibility?: {
			userIds?: Array<number> | null;
			groupIds?: Array<number> | null;
		} | null;
		/** List of IDs of page owners */
		owners?: Array<{
			id?: number | null;
			type?: string | null;
			displayName?: string | null;
		}> | null;
	};
	'pages.list': Array<{
		id?: number | null;
		name?: string | null;
		children?: Array<{
			id?: number | null;
			name?: string | null;
			children?: Array<{
				id?: number | null;
				name?: string | null;
				children?: Array<Record<string, DomoJsonValue>> | null;
			}> | null;
		}> | null;
	}>;
	'pages.update': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'projectLists.create': {
		id?: string | null;
		name?: string | null;
		type?: string | null;
		index?: number | null;
	};
	'projectLists.delete': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'projectLists.get': {
		id?: string | null;
		name?: string | null;
		type?: string | null;
		index?: number | null;
	};
	'projectLists.list': Array<{
		id?: string | null;
		name?: string | null;
		type?: string | null;
		index?: number | null;
	}>;
	'projectLists.update': {
		id?: string | null;
		name?: string | null;
		type?: string | null;
		index?: number | null;
	};
	'projectMembers.list': Array<number>;
	'projectMembers.update': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'projects.create': {
		id?: string | null;
		name?: string | null;
		members?: Array<number> | null;
		createdBy?: number | null;
		createdDate?: string | null;
		public?: boolean | null;
	};
	'projects.delete': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': {
		id?: string | null;
		name?: string | null;
		members?: Array<number> | null;
		createdBy?: number | null;
		createdDate?: string | null;
		public?: boolean | null;
	};
	'projects.list': Array<{
		id?: string | null;
		name?: string | null;
		members?: Array<number> | null;
		createdBy?: number | null;
		createdDate?: string | null;
		public?: boolean | null;
	}>;
	'projects.update': {
		id?: string | null;
		name?: string | null;
		members?: Array<number> | null;
		createdBy?: number | null;
		createdDate?: string | null;
		public?: boolean | null;
	};
	'streamExecutions.abort': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'streamExecutions.commit': {
		id?: number | null;
		startedAt?: string | null;
		currentState?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	};
	'streamExecutions.create': {
		id?: number | null;
		startedAt?: string | null;
		currentState?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	};
	'streamExecutions.get': {
		id?: number | null;
		startedAt?: string | null;
		currentState?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	};
	'streamExecutions.list': Array<{
		id?: number | null;
		startedAt?: string | null;
		currentState?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	}>;
	'streamExecutions.uploadPart': {
		id?: number | null;
		startedAt?: string | null;
		currentState?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	};
	'streams.create': {
		id?: number | null;
		dataSet?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			rows?: number | null;
			columns?: number | null;
			owner?: {
				id?: number | null;
				name?: string | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			pdpEnabled?: boolean | null;
		} | null;
		updateMethod?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	};
	'streams.delete': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'streams.get': {
		id?: number | null;
		dataSet?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			rows?: number | null;
			columns?: number | null;
			owner?: {
				id?: number | null;
				name?: string | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			pdpEnabled?: boolean | null;
		} | null;
		updateMethod?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	};
	'streams.list': Array<{
		id?: number | null;
		dataSet?: {
			id?: string | null;
			pdpEnabled?: boolean | null;
		} | null;
		updateMethod?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	}>;
	'streams.search': Array<{
		id?: number | null;
		dataSet?: {
			id?: string | null;
			pdpEnabled?: boolean | null;
		} | null;
		updateMethod?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	}>;
	'streams.update': {
		id?: number | null;
		dataSet?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			rows?: number | null;
			columns?: number | null;
			owner?: {
				id?: number | null;
				name?: string | null;
			} | null;
			createdAt?: string | null;
			updatedAt?: string | null;
			pdpEnabled?: boolean | null;
		} | null;
		updateMethod?: string | null;
		createdAt?: string | null;
		modifiedAt?: string | null;
	};
	'taskAttachments.delete': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
	'taskAttachments.list': Array<{
		id?: number | null;
		taskId?: number | null;
		createdDate?: string | null;
		createdBy?: number | null;
		fileName?: string | null;
		mimeType?: string | null;
	}>;
	'tasks.create': {
		id?: string | null;
		projectId?: string | null;
		projectListId?: string | null;
		taskName?: string | null;
		createdDate?: string | null;
		updatedDate?: string | null;
		priority?: number | null;
		createdBy?: number | null;
		ownedBy?: number | null;
		contributors?: Array<number> | null;
		attachmentCount?: number | null;
		tags?: Array<Record<string, DomoJsonValue>> | null;
		archived?: boolean | null;
	};
	'tasks.get': {
		id?: string | null;
		projectId?: string | null;
		projectListId?: string | null;
		taskName?: string | null;
		createdDate?: string | null;
		updatedDate?: string | null;
		priority?: number | null;
		createdBy?: number | null;
		ownedBy?: number | null;
		contributors?: Array<number> | null;
		attachmentCount?: number | null;
		tags?: Array<Record<string, DomoJsonValue>> | null;
		archived?: boolean | null;
	};
	'tasks.list': Array<{
		id?: string | null;
		projectId?: string | null;
		projectListId?: string | null;
		taskName?: string | null;
		createdDate?: string | null;
		priority?: number | null;
		createdBy?: number | null;
		ownedBy?: number | null;
		contributors?: Array<number> | null;
		attachmentCount?: number | null;
		tags?: Array<Record<string, DomoJsonValue>> | null;
		archived?: boolean | null;
	}>;
	'tasks.listByList': Array<{
		id?: string | null;
		projectId?: string | null;
		projectListId?: string | null;
		taskName?: string | null;
		createdDate?: string | null;
		priority?: number | null;
		createdBy?: number | null;
		ownedBy?: number | null;
		contributors?: Array<number> | null;
		attachmentCount?: number | null;
		tags?: Array<Record<string, DomoJsonValue>> | null;
		archived?: boolean | null;
	}>;
	'tasks.update': {
		id?: string | null;
		projectId?: string | null;
		projectListId?: string | null;
		taskName?: string | null;
		createdDate?: string | null;
		updatedDate?: string | null;
		priority?: number | null;
		createdBy?: number | null;
		ownedBy?: number | null;
		contributors?: Array<number> | null;
		attachmentCount?: number | null;
		tags?: Array<Record<string, DomoJsonValue>> | null;
		archived?: boolean | null;
	};
	'users.create': {
		alternateEmail?: string | null;
		createdAt?: string | null;
		email?: string | null;
		employeeNumber?: number | null;
		groups?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
		id?: number | null;
		image?: string | null;
		location?: string | null;
		name?: string | null;
		phone?: string | null;
		role?: string | null;
		title?: string | null;
		updatedAt?: string | null;
	};
	'users.get': {
		id?: number | null;
		title?: string | null;
		email?: string | null;
		alternateEmail?: string | null;
		role?: string | null;
		phone?: string | null;
		name?: string | null;
		location?: string | null;
		roleId?: string | null;
		employeeNumber?: number | null;
		createdAt?: string | null;
		updatedAt?: string | null;
		deleted?: boolean | null;
		image?: string | null;
		groups?: Array<{
			id?: number | null;
			name?: string | null;
		}> | null;
	};
	'users.list': Array<{
		id?: number | null;
		title?: string | null;
		email?: string | null;
		role?: string | null;
		phone?: string | null;
		name?: string | null;
	}>;
	'users.update': {
		/** Domo accepted the call; it answered with no body. */
		success: true;
	};
};
