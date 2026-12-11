import type {
	NocoDBOperationInput,
	NocoDBOperationKey,
	NocoDBOperationOutput,
} from './endpoints/types';

export type NocoDBOperationTestCase = {
	key: NocoDBOperationKey;
	input: NocoDBOperationInput;
	output: NocoDBOperationOutput;
};

// Synthetic, documentation-derived fixtures used to exercise every route without credentials.
export const NocoDBOperationTestCases: readonly NocoDBOperationTestCase[] = [
	{ key: 'workspacesList', input: { path: {} }, output: { list: [] } },
	{
		key: 'workspaceCreate',
		input: { path: {}, body: { title: 'sample' } },
		output: {
			id: 'sample',
			title: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'workspaceRead',
		input: {
			path: { workspaceId: 'sample-workspaceId' },
			query: { include: [] },
		},
		output: {
			id: 'sample',
			title: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'workspaceUpdate',
		input: {
			path: { workspaceId: 'sample-workspaceId' },
			body: { title: 'sample' },
		},
		output: {
			id: 'sample',
			title: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'workspaceDelete',
		input: { path: { workspaceId: 'sample-workspaceId' } },
		output: undefined,
	},
	{
		key: 'basesList',
		input: {
			path: { workspaceId: 'sample-workspaceId' },
			query: { limit: 1, offset: 0 },
		},
		output: {
			list: [
				{
					id: 'base',
					title: 'Projects',
					meta: {},
					created_at: '2026-01-01',
					updated_at: '2026-01-01',
					workspace_id: 'workspace',
				},
			],
			pageInfo: { totalRows: 1, page: 1, isFirstPage: true, isLastPage: true },
		},
	},
	{
		key: 'baseCreate',
		input: {
			path: { workspaceId: 'sample-workspaceId' },
			body: { title: 'sample' },
		},
		output: {
			id: 'sample',
			title: 'sample',
			meta: {},
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
			workspace_id: 'sample',
		},
	},
	{
		key: 'workspaceMembersRead',
		input: {
			path: { workspaceId: 'sample-workspaceId' },
			query: { 'include[]': 'members' },
		},
		output: {
			id: 'sample',
			title: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
			individual_members: { workspace_members: [] },
		},
	},
	{
		key: 'workspaceMembersInvite',
		input: { path: { workspaceId: 'sample-workspaceId' }, body: [] },
		output: [],
	},
	{
		key: 'workspaceMembersUpdate',
		input: { path: { workspaceId: 'sample-workspaceId' }, body: [] },
		output: [],
	},
	{
		key: 'workspaceMembersDelete',
		input: { path: { workspaceId: 'sample-workspaceId' }, body: [] },
		output: undefined,
	},
	{
		key: 'baseRead',
		input: { path: { baseId: 'sample-baseId' } },
		output: {
			id: 'sample',
			title: 'sample',
			meta: {},
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
			workspace_id: 'sample',
		},
	},
	{
		key: 'baseUpdate',
		input: { path: { baseId: 'sample-baseId' }, body: {} },
		output: {
			id: 'sample',
			title: 'sample',
			meta: {},
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
			workspace_id: 'sample',
		},
	},
	{
		key: 'baseDelete',
		input: { path: { baseId: 'sample-baseId' } },
		output: undefined,
	},
	{
		key: 'tablesList',
		input: { path: { baseId: 'sample-baseId' } },
		output: { list: [] },
	},
	{
		key: 'tableCreate',
		input: { path: { baseId: 'sample-baseId' }, body: { title: 'sample' } },
		output: {
			id: 'sample',
			title: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			display_field_id: 'sample',
			fields: [
				{ id: 'pk', title: 'Id', type: 'ID' },
				{
					id: 'cost',
					title: 'Cost',
					type: 'Decimal',
					options: { precision: 2 },
				},
			],
			views: [],
		},
	},
	{
		key: 'tableRead',
		input: { path: { tableId: 'sample-tableId', baseId: 'sample-baseId' } },
		output: {
			id: 'sample',
			title: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			display_field_id: 'sample',
			fields: [
				{
					id: 'email',
					title: 'Email',
					type: 'Email',
					options: { validation: true },
				},
				{
					id: 'price',
					title: 'Price',
					type: 'Currency',
					options: { locale: 'en-US', code: 'USD' },
				},
				{ id: 'pk', title: 'Id', type: 'ID' },
				{
					id: 'cost',
					title: 'Cost',
					type: 'Decimal',
					options: { precision: 2 },
				},
			],
			views: [],
		},
	},
	{
		key: 'tableUpdate',
		input: {
			path: { tableId: 'sample-tableId', baseId: 'sample-baseId' },
			body: { title: 'sample' },
		},
		output: {
			id: 'sample',
			title: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			display_field_id: 'sample',
			fields: [
				{ id: 'pk', title: 'Id', type: 'ID' },
				{
					id: 'cost',
					title: 'Cost',
					type: 'Decimal',
					options: { precision: 2 },
				},
			],
			views: [],
		},
	},
	{
		key: 'tableDelete',
		input: { path: { baseId: 'sample-baseId', tableId: 'sample-tableId' } },
		output: undefined,
	},
	{
		key: 'viewsList',
		input: { path: { baseId: 'sample-baseId', tableId: 'sample-tableId' } },
		output: { list: [] },
	},
	{
		key: 'viewCreate',
		input: {
			path: { baseId: 'sample-baseId', tableId: 'sample-tableId' },
			body: { title: 'sample', type: 'grid' },
		},
		output: { id: 'sample', title: 'sample', type: 'grid' },
	},
	{
		key: 'fieldCreate',
		input: {
			path: { tableId: 'sample-tableId', baseId: 'sample-baseId' },
			body: { title: 'Notes', type: 'LongText', options: { rich_text: true } },
		},
		output: {},
	},
	{
		key: 'fieldRead',
		input: { path: { baseId: 'sample-baseId', fieldId: 'sample-fieldId' } },
		output: {
			id: 'email',
			title: 'Email',
			type: 'Email',
			options: { validation: true },
		},
	},
	{
		key: 'fieldUpdate',
		input: {
			path: { baseId: 'sample-baseId', fieldId: 'sample-fieldId' },
			body: {},
		},
		output: {},
	},
	{
		key: 'fieldDelete',
		input: { path: { fieldId: 'sample-fieldId', baseId: 'sample-baseId' } },
		output: undefined,
	},
	{
		key: 'fieldOptionsCreate',
		input: {
			path: { baseId: 'sample-baseId', fieldId: 'sample-fieldId' },
			body: { choices: [{ title: 'sample' }] },
		},
		output: {},
	},
	{
		key: 'fieldOptionsDelete',
		input: {
			path: { baseId: 'sample-baseId', fieldId: 'sample-fieldId' },
			body: { choices: [{ title: 'sample' }] },
		},
		output: {},
	},
	{
		key: 'viewRead',
		input: { path: { baseId: 'sample-baseId', viewId: 'sample-viewId' } },
		output: { id: 'sample', title: 'sample', type: 'grid' },
	},
	{
		key: 'viewUpdate',
		input: {
			path: { baseId: 'sample-baseId', viewId: 'sample-viewId' },
			body: {},
		},
		output: { id: 'sample', title: 'sample', type: 'grid' },
	},
	{
		key: 'viewDelete',
		input: { path: { baseId: 'sample-baseId', viewId: 'sample-viewId' } },
		output: undefined,
	},
	{
		key: 'viewFiltersList',
		input: { path: { baseId: 'sample-baseId', viewId: 'sample-viewId' } },
		output: {},
	},
	{
		key: 'viewFilterCreate',
		input: {
			path: { baseId: 'sample-baseId', viewId: 'sample-viewId' },
			body: { field_id: 'sample', operator: 'sample' },
		},
		output: { field_id: 'sample', operator: 'sample' },
	},
	{
		key: 'viewFilterReplace',
		input: {
			path: { baseId: 'sample-baseId', viewId: 'sample-viewId' },
			body: { field_id: 'sample', operator: 'sample' },
		},
		output: { field_id: 'sample', operator: 'sample' },
	},
	{
		key: 'viewFilterUpdate',
		input: {
			path: { baseId: 'sample-baseId', viewId: 'sample-viewId' },
			body: { id: 'sample', field_id: 'sample', operator: 'sample' },
		},
		output: { field_id: 'sample', operator: 'sample' },
	},
	{
		key: 'viewFilterDelete',
		input: {
			path: { baseId: 'sample-baseId', viewId: 'sample-viewId' },
			body: { id: 'sample' },
		},
		output: {},
	},
	{
		key: 'viewSortsList',
		input: { path: { baseId: 'sample-baseId', viewId: 'sample-viewId' } },
		output: { list: [] },
	},
	{
		key: 'viewSortCreate',
		input: {
			path: { baseId: 'sample-baseId', viewId: 'sample-viewId' },
			body: { field_id: 'sample' },
		},
		output: { id: 'sample', field_id: 'sample', direction: 'asc' },
	},
	{
		key: 'viewSortUpdate',
		input: {
			path: { baseId: 'sample-baseId', viewId: 'sample-viewId' },
			body: { id: 'sample' },
		},
		output: { id: 'sample', field_id: 'sample', direction: 'asc' },
	},
	{
		key: 'viewSortDelete',
		input: {
			path: { baseId: 'sample-baseId', viewId: 'sample-viewId' },
			body: { id: 'sample' },
		},
		output: {},
	},
	{
		key: 'baseMembersList',
		input: {
			path: { baseId: 'sample-baseId' },
			query: { 'include[]': 'members' },
		},
		output: {
			id: 'sample',
			title: 'sample',
			meta: {},
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
			workspace_id: 'sample',
		},
	},
	{
		key: 'baseMembersInvite',
		input: { path: { baseId: 'sample-baseId' }, body: [] },
		output: [],
	},
	{
		key: 'baseMembersUpdate',
		input: { path: { baseId: 'sample-baseId' }, body: [] },
		output: [],
	},
	{
		key: 'baseMembersDelete',
		input: { path: { baseId: 'sample-baseId' }, body: [] },
		output: undefined,
	},
	{
		key: 'permissionsList',
		input: {
			path: { baseId: 'sample-baseId' },
			query: { tableId: 'sample', entity: 'table' },
		},
		output: { list: [] },
	},
	{
		key: 'permissionSet',
		input: {
			path: { baseId: 'sample-baseId' },
			body: {
				entity: 'table',
				entity_id: 'sample',
				permission: 'TABLE_VISIBILITY',
				granted_type: 'role',
			},
		},
		output: {},
	},
	{
		key: 'permissionDelete',
		input: {
			path: { baseId: 'sample-baseId', permissionId: 'sample-permissionId' },
		},
		output: undefined,
	},
	{
		key: 'scriptsList',
		input: { path: { baseId: 'sample-baseId' } },
		output: { list: [] },
	},
	{
		key: 'scriptCreate',
		input: { path: { baseId: 'sample-baseId' }, body: { title: 'sample' } },
		output: {
			id: 'sample',
			title: 'sample',
			script: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'scriptRead',
		input: { path: { scriptId: 'sample-scriptId', baseId: 'sample-baseId' } },
		output: {
			id: 'sample',
			title: 'sample',
			script: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'scriptUpdate',
		input: {
			path: { scriptId: 'sample-scriptId', baseId: 'sample-baseId' },
			body: {},
		},
		output: {
			id: 'sample',
			title: 'sample',
			script: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'scriptDelete',
		input: { path: { scriptId: 'sample-scriptId', baseId: 'sample-baseId' } },
		output: undefined,
	},
	{
		key: 'dashboardsList',
		input: { path: { baseId: 'sample-baseId' } },
		output: { list: [] },
	},
	{
		key: 'dashboardCreate',
		input: { path: { baseId: 'sample-baseId' }, body: { title: 'sample' } },
		output: {
			id: 'sample',
			title: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'dashboardRead',
		input: {
			path: { baseId: 'sample-baseId', dashboardId: 'sample-dashboardId' },
			query: { include: ['widgets'] },
		},
		output: {
			id: 'sample',
			title: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'dashboardUpdate',
		input: {
			path: { baseId: 'sample-baseId', dashboardId: 'sample-dashboardId' },
			body: {},
		},
		output: {
			id: 'sample',
			title: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'dashboardDelete',
		input: {
			path: { baseId: 'sample-baseId', dashboardId: 'sample-dashboardId' },
		},
		output: undefined,
	},
	{
		key: 'dashboardDataRead',
		input: {
			path: { baseId: 'sample-baseId', dashboardId: 'sample-dashboardId' },
		},
		output: { widgets: {} },
	},
	{
		key: 'widgetsList',
		input: {
			path: { baseId: 'sample-baseId', dashboardId: 'sample-dashboardId' },
		},
		output: { list: [] },
	},
	{
		key: 'widgetCreate',
		input: {
			path: { baseId: 'sample-baseId', dashboardId: 'sample-dashboardId' },
			body: { title: 'sample', type: 'chart' },
		},
		output: {
			id: 'sample',
			title: 'sample',
			dashboard_id: 'sample',
			type: 'chart',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'widgetRead',
		input: {
			path: {
				baseId: 'sample-baseId',
				dashboardId: 'sample-dashboardId',
				widgetId: 'sample-widgetId',
			},
		},
		output: {
			id: 'sample',
			title: 'sample',
			dashboard_id: 'sample',
			type: 'chart',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'widgetUpdate',
		input: {
			path: {
				baseId: 'sample-baseId',
				dashboardId: 'sample-dashboardId',
				widgetId: 'sample-widgetId',
			},
			body: {},
		},
		output: {
			id: 'sample',
			title: 'sample',
			dashboard_id: 'sample',
			type: 'chart',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'widgetDelete',
		input: {
			path: {
				baseId: 'sample-baseId',
				dashboardId: 'sample-dashboardId',
				widgetId: 'sample-widgetId',
			},
		},
		output: undefined,
	},
	{
		key: 'widgetDataRead',
		input: {
			path: {
				baseId: 'sample-baseId',
				dashboardId: 'sample-dashboardId',
				widgetId: 'sample-widgetId',
			},
		},
		output: {},
	},
	{
		key: 'workflowsList',
		input: { path: { baseId: 'sample-baseId' } },
		output: { list: [] },
	},
	{
		key: 'workflowRead',
		input: {
			path: { baseId: 'sample-baseId', workflowId: 'sample-workflowId' },
		},
		output: {
			id: 'sample',
			title: 'sample',
			base_id: 'sample',
			workspace_id: 'sample',
			created_at: '2026-01-01T00:00:00.000Z',
			updated_at: '2026-01-01T00:00:00.000Z',
		},
	},
	{
		key: 'workflowExecute',
		input: {
			path: { baseId: 'sample-baseId', workflowId: 'sample-workflowId' },
			body: {},
		},
		output: {},
	},
	{
		key: 'workflowExecutionsList',
		input: {
			path: { baseId: 'sample-baseId', workflowId: 'sample-workflowId' },
			query: { limit: 25, offset: 0 },
		},
		output: { list: [] },
	},
	{
		key: 'workflowExecutionRead',
		input: {
			path: {
				baseId: 'sample-baseId',
				workflowId: 'sample-workflowId',
				executionId: 'sample-executionId',
			},
		},
		output: { id: 'sample', workflow_id: 'sample', status: 'queued' },
	},
	{
		key: 'dbDataTableRowList',
		input: {
			path: { baseId: 'sample-baseId', tableId: 'sample-tableId' },
			query: {
				fields: [],
				sort: [],
				where: 'sample',
				whereTz: 'sample',
				page: 1,
				nestedPage: 1,
				pageSize: 1,
				limit: 1,
				offset: 0,
				nestedLimit: 1,
				viewId: 'sample',
				linksAsLtar: 'true',
				fieldIdOnResult: 'true',
			},
		},
		output: {},
	},
	{
		key: 'dbDataTableRowCreate',
		input: {
			path: { baseId: 'sample-baseId', tableId: 'sample-tableId' },
			query: {
				view_id: 'sample',
				linksAsLtar: 'true',
				fieldIdOnResult: 'true',
			},
			body: { fields: {} },
		},
		output: { records: [] },
	},
	{
		key: 'dbDataTableRowUpdate',
		input: {
			path: { baseId: 'sample-baseId', tableId: 'sample-tableId' },
			query: {
				view_id: 'sample',
				linksAsLtar: 'true',
				fieldIdOnResult: 'true',
			},
			body: { id: 'sample', fields: {} },
		},
		output: { records: [] },
	},
	{
		key: 'dbDataTableRowDelete',
		input: {
			path: { baseId: 'sample-baseId', tableId: 'sample-tableId' },
			query: { records: [], view_id: 'sample' },
			body: { id: 'sample' },
		},
		output: { records: [] },
	},
	{
		key: 'dbDataTableRowUpsert',
		input: {
			path: { baseId: 'sample-baseId', tableId: 'sample-tableId' },
			query: { linksAsLtar: 'true', fieldIdOnResult: 'true' },
			body: { fieldsToMergeOn: ['sample'], records: { fields: {} } },
		},
		output: {},
	},
	{
		key: 'dbDataTableRowRead',
		input: {
			path: {
				baseId: 'sample-baseId',
				tableId: 'sample-tableId',
				recordId: 'sample-recordId',
			},
			query: {
				view_id: 'sample',
				fields: [],
				linksAsLtar: 'true',
				fieldIdOnResult: 'true',
			},
		},
		output: { id: 'sample' },
	},
	{
		key: 'dbDataTableRowAttachmentUpload',
		input: {
			path: {
				baseId: 'sample-baseId',
				tableId: 'sample-tableId',
				recordId: 'sample-recordId',
				fieldId: 'sample-fieldId',
			},
			body: {
				contentType: 'image/png',
				file: 'c2FtcGxl',
				filename: 'sample.png',
			},
		},
		output: { id: 'sample' },
	},
	{
		key: 'dbDataTableRowCount',
		input: {
			path: { baseId: 'sample-baseId', tableId: 'sample-tableId' },
			query: { viewId: 'sample', where: 'sample', whereTz: 'sample' },
		},
		output: {},
	},
	{
		key: 'dbDataTableRowNestedList',
		input: {
			path: {
				baseId: 'sample-baseId',
				tableId: 'sample-tableId',
				linkFieldId: 'sample-linkFieldId',
				recordId: 'sample-recordId',
			},
			query: {
				fields: [],
				sort: [],
				where: 'sample',
				whereTz: 'sample',
				page: 1,
				pageSize: 1,
				fieldIdOnResult: 'true',
				linksAsLtar: 'true',
			},
		},
		output: {},
	},
	{
		key: 'dbDataTableRowNestedLink',
		input: {
			path: {
				baseId: 'sample-baseId',
				tableId: 'sample-tableId',
				linkFieldId: 'sample-linkFieldId',
				recordId: 'sample-recordId',
			},
			query: { view_id: 'sample' },
			body: { id: 'sample' },
		},
		output: { success: false },
	},
	{
		key: 'dbDataTableRowNestedUnlink',
		input: {
			path: {
				baseId: 'sample-baseId',
				tableId: 'sample-tableId',
				linkFieldId: 'sample-linkFieldId',
				recordId: 'sample-recordId',
			},
			query: { view_id: 'sample' },
			body: { id: 'sample' },
		},
		output: { success: false },
	},
	{
		key: 'triggerAction',
		input: {
			path: {
				baseId: 'sample-baseId',
				tableId: 'sample-tableId',
				columnId: 'sample-columnId',
			},
			body: { rowIds: ['sample'] },
		},
		output: [],
	},
	{
		key: 'teamsList',
		input: { path: { workspaceId: 'sample-workspaceId' } },
		output: { list: [] },
	},
	{
		key: 'teamsCreate',
		input: {
			path: { workspaceId: 'sample-workspaceId' },
			body: { title: 'x' },
		},
		output: { id: 'sample', title: 'sample', members_count: 1 },
	},
	{
		key: 'teamsRead',
		input: {
			path: { workspaceId: 'sample-workspaceId', teamId: 'sample-teamId' },
		},
		output: { title: 'sample', members: [] },
	},
	{
		key: 'teamsUpdate',
		input: {
			path: { workspaceId: 'sample-workspaceId', teamId: 'sample-teamId' },
			body: {},
		},
		output: { id: 'sample', title: 'sample', members_count: 1 },
	},
	{
		key: 'teamsDelete',
		input: {
			path: { workspaceId: 'sample-workspaceId', teamId: 'sample-teamId' },
			query: { force: 'true' },
		},
		output: {},
	},
	{
		key: 'teamsMembersAdd',
		input: {
			path: { workspaceId: 'sample-workspaceId', teamId: 'sample-teamId' },
			body: [],
		},
		output: [],
	},
	{
		key: 'teamsMembersRemove',
		input: {
			path: { workspaceId: 'sample-workspaceId', teamId: 'sample-teamId' },
			body: [],
		},
		output: {},
	},
	{
		key: 'teamsMembersUpdate',
		input: {
			path: { workspaceId: 'sample-workspaceId', teamId: 'sample-teamId' },
			body: [],
		},
		output: [],
	},
	{
		key: 'environmentsList',
		input: { path: { workspaceId: 'sample-workspaceId' } },
		output: { list: [] },
	},
	{
		key: 'environmentsCreate',
		input: {
			path: { workspaceId: 'sample-workspaceId' },
			body: { title: 'x' },
		},
		output: {
			id: 'sample',
			key: 'sample',
			title: 'sample',
			is_default: false,
			is_locked: false,
		},
	},
	{
		key: 'environmentsUpdate',
		input: {
			path: {
				workspaceId: 'sample-workspaceId',
				environmentId: 'sample-environmentId',
			},
			body: {},
		},
		output: {
			id: 'sample',
			key: 'sample',
			title: 'sample',
			is_default: false,
			is_locked: false,
		},
	},
	{
		key: 'environmentsDelete',
		input: {
			path: {
				workspaceId: 'sample-workspaceId',
				environmentId: 'sample-environmentId',
			},
		},
		output: false,
	},
	{
		key: 'orgEnvironmentsList',
		input: { path: { orgId: 'sample-orgId' } },
		output: { list: [] },
	},
	{
		key: 'orgEnvironmentsCreate',
		input: { path: { orgId: 'sample-orgId' }, body: { title: 'x' } },
		output: {
			id: 'sample',
			key: 'sample',
			title: 'sample',
			is_default: false,
			is_locked: false,
		},
	},
	{
		key: 'orgEnvironmentsUpdate',
		input: {
			path: { orgId: 'sample-orgId', environmentId: 'sample-environmentId' },
			body: {},
		},
		output: {
			id: 'sample',
			key: 'sample',
			title: 'sample',
			is_default: false,
			is_locked: false,
		},
	},
	{
		key: 'orgEnvironmentsDelete',
		input: {
			path: { orgId: 'sample-orgId', environmentId: 'sample-environmentId' },
		},
		output: false,
	},
	{
		key: 'feedbackSubmit',
		input: {
			path: {},
			body: {
				source: { origin: 'user_request' },
				type: 'bug',
				summary: 'sample',
				intent: 'sample',
			},
		},
		output: { feedbackId: 'sample', status: 'received' },
	},
	{
		key: 'commentsList',
		input: {
			path: {
				baseId: 'sample-baseId',
				tableId: 'sample-tableId',
				recordId: 'sample-recordId',
			},
		},
		output: { list: [] },
	},
	{
		key: 'commentsCreate',
		input: {
			path: {
				baseId: 'sample-baseId',
				tableId: 'sample-tableId',
				recordId: 'sample-recordId',
			},
			body: { comment: 'sample' },
		},
		output: {},
	},
	{
		key: 'commentsUpdate',
		input: {
			path: { baseId: 'sample-baseId', commentId: 'sample-commentId' },
			body: { comment: 'sample' },
		},
		output: {},
	},
	{
		key: 'commentsDelete',
		input: { path: { baseId: 'sample-baseId', commentId: 'sample-commentId' } },
		output: false,
	},
	{
		key: 'commentsResolve',
		input: { path: { baseId: 'sample-baseId', commentId: 'sample-commentId' } },
		output: {},
	},
];
