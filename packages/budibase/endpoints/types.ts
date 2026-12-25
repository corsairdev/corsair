import { z } from 'zod';

// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();

const workspaceId = z
	.string()
	.max(200)
	.regex(/^app_[\w-]+$/, 'A workspace id such as app_dev_44da...');
const devId = z
	.string()
	.max(200)
	.regex(
		/^app_dev_[\w-]+$/,
		'The id of the workspace in development, which starts with app_dev_',
	);
/** Tables of connected databases have their name in the id, encoded. */
const tableId = z
	.string()
	.max(500)
	.regex(
		/^(ta_[\w-]+|datasource_plus_[\w%.~!*\x27()-]+)$/,
		'A table id such as ta_17125e...',
	);
const ownTable = z
	.string()
	.max(200)
	.regex(
		/^ta_(?!users$)[\w-]+$/,
		'A table of Budibase itself, not of a connected database, and not the users',
	);
/** Rows of the users are changed with the operations for users. */
const rowTable = tableId.refine(
	(v) => v !== 'ta_users',
	'Users are changed with users.update and users.delete',
);
const rowId = z
	.string()
	.max(1000)
	.regex(
		/^(ro_[\w-]+|%5B[\w%.~!*\x27()-]+%5D)$/,
		'A row id such as ro_ta_17125e..._4a33...',
	);
const viewId = z
	.string()
	.max(600)
	.regex(
		/^view_[\w%.~!*\x27()-]+$/,
		'A view id such as view_ta_17125e..._5c1f...',
	);
const queryId = z
	.string()
	.max(300)
	.regex(/^query_[\w-]+$/, 'A query id such as query_datasource_...');
const userId = z
	.string()
	.max(200)
	.regex(/^us_[\w-]+$/, 'A user id such as us_27136d...');
/** Budibase keeps names that start with _ for itself. */
const columnName = z
	.string()
	.max(128)
	.regex(
		/^[^_\s](.*\S)?$/,
		'A column name that does not start with _ or a space',
	);
const scalar = z.union([z.string().min(1), z.number(), z.boolean()]);
const filter = z
	.strictObject({
		column: z.string().min(1).describe('Column, by its name'),
		operator: z
			.enum([
				'equal',
				'not_equal',
				'starts_with',
				'contains_text',
				'one_of',
				'not_one_of',
				'has_all',
				'has_none',
				'has_any',
				'between',
				'empty',
				'not_empty',
			])
			.describe(
				'has_all, has_none and has_any are for columns with several choices. empty finds columns nobody filled, not those with an empty list. between takes from, to or both',
			),
		value: z
			.union([scalar, z.array(scalar).min(1).max(500)])
			.optional()
			.describe(
				'Value to compare with: a list for one_of, not_one_of and has_..., none for empty, not_empty and between',
			),
		from: z
			.union([z.string().min(1), z.number()])
			.optional()
			.describe('Lowest number or first date, included'),
		to: z
			.union([z.string().min(1), z.number()])
			.optional()
			.describe('Highest number or last date, included'),
	})
	.refine((v) => {
		const many = /_of$|^has_/.test(v.operator);
		const none = /empty|between/.test(v.operator);
		return (
			(none
				? v.value === undefined
				: v.value !== undefined && Array.isArray(v.value) === many) &&
			(v.operator === 'between') ===
				(v.from !== undefined || v.to !== undefined)
		);
	}, 'The operator needs another kind of value: a list for one_of, not_one_of and has_..., from or to for between, none for empty and not_empty, else one value');
/** A view of the API of Budibase takes no ranges. */
const viewFilter = filter.refine(
	(v) => v.operator !== 'between',
	'A view cannot have between here, the API of Budibase does not store it',
);
/** The columns are up to the customer. */
const values = z
	.record(columnName, z.json())
	.refine((v) => Object.keys(v).length > 0, 'Give at least one column');
const parameters = z.record(
	z.string().min(1),
	z.union([z.string(), z.number(), z.boolean()]),
);
const newColumn = z
	.strictObject({
		name: columnName,
		type: z
			.enum([
				'string',
				'longform',
				'number',
				'bigint',
				'boolean',
				'datetime',
				'options',
				'array',
				'barcodeqr',
				'attachment',
				'attachment_single',
				'auto_id',
				'formula',
				'link',
			])
			.describe(
				'options is one choice, array several choices, auto_id a counter, link a relation to another table',
			),
		required: z.boolean().optional().describe('Left out, false'),
		options: z
			.array(z.string().min(1))
			.min(1)
			.max(500)
			.optional()
			.describe('The choices, for options and array'),
		date_only: z
			.boolean()
			.optional()
			.describe('For datetime: true leaves out the time'),
		formula: z
			.string()
			.min(1)
			.max(5000)
			.optional()
			.describe('For formula, such as {{ name }}'),
		to_table: z
			.string()
			.regex(/^ta_[\w-]+$/)
			.optional()
			.describe('For link: the other table'),
		to_column: columnName
			.optional()
			.describe(
				'For link: name of the column that is added to the other table',
			),
		relation: z
			.enum(['many_to_many', 'to_one', 'to_many'])
			.optional()
			.describe(
				'For link. to_one: a row here has one row there. to_many: a row here has several there, and each of them belongs to one row here',
			),
	})
	.refine(
		(v) =>
			(v.type === 'options' || v.type === 'array') ===
			(v.options !== undefined),
		'options and array need options, other types have none',
	)
	.refine(
		(v) => (v.type === 'formula') === (v.formula !== undefined),
		'formula goes with the type formula',
	)
	.refine(
		(v) =>
			[v.to_table, v.to_column, v.relation].every(
				(part) => (part !== undefined) === (v.type === 'link'),
			),
		'link needs to_table, to_column and relation, other types have none',
	)
	.refine(
		(v) => v.date_only === undefined || v.type === 'datetime',
		'date_only goes with the type datetime',
	)
	.refine(
		(v) => !v.required || !['auto_id', 'formula', 'link'].includes(v.type),
		'This type cannot be required',
	);
const viewColumn = z.strictObject({
	name: z.string().min(1).describe('Column of the table'),
	read_only: z.boolean().optional().describe('Left out, false'),
	width: z
		.number()
		.int()
		.min(50)
		.max(2000)
		.optional()
		.describe('Width in pixels'),
});
const calculation = z
	.strictObject({
		name: columnName.describe('Name of the result'),
		type: z.enum(['sum', 'avg', 'min', 'max', 'count']),
		column: z.string().min(1).describe('Column it is about'),
		distinct: z
			.boolean()
			.optional()
			.describe('For count: true counts each value once'),
	})
	.refine(
		(v) => v.distinct === undefined || v.type === 'count',
		'distinct goes with count',
	);

export const budibaseEndpointInputSchemas = {
	'server.getMetrics': z.strictObject({}),
	'queries.read': z.strictObject({
		query_id: queryId.describe('Query, from queries.search'),
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
		parameters: parameters
			.optional()
			.describe(
				'Values for the parameters of the query. Those left out take their default',
			),
		page: z
			.union([z.string().min(1), z.number()])
			.optional()
			.describe('For queries on web services with pages: page to give'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('For queries on web services with pages: rows per page'),
	}),
	'queries.execute': z.strictObject({
		query_id: queryId.describe('Query, from queries.search'),
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
		parameters: parameters
			.optional()
			.describe(
				'Values for the parameters of the query. Those left out take their default',
			),
		page: z
			.union([z.string().min(1), z.number()])
			.optional()
			.describe('For queries on web services with pages: page to give'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('For queries on web services with pages: rows per page'),
	}),
	'queries.search': z.strictObject({
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
		name: z.string().min(1).optional().describe('Start of the name'),
	}),
	'roles.assign': z
		.strictObject({
			user_ids: z
				.array(userId)
				.min(1)
				.max(100)
				.describe('Users, from users.search'),
			access: z
				.enum(['role', 'workspace_builder', 'global_builder', 'global_admin'])
				.describe(
					'What is given or taken. role is a role in one workspace, workspace_builder may build one workspace, global_builder all of them, global_admin may do everything',
				),
			workspace_id: workspaceId
				.optional()
				.describe('Workspace, for role and workspace_builder'),
			role_id: z
				.string()
				.max(200)
				.regex(/^[\w-]+$/)
				.optional()
				.describe(
					'For role: BASIC, POWER, ADMIN, or the id of a role of your own',
				),
		})
		.refine(
			(v) =>
				(v.role_id !== undefined) === (v.access === 'role') &&
				(v.workspace_id !== undefined) ===
					(v.access === 'role' || v.access === 'workspace_builder'),
			'role needs workspace_id and role_id, workspace_builder needs workspace_id, the others need neither',
		),
	'roles.unassign': z
		.strictObject({
			user_ids: z
				.array(userId)
				.min(1)
				.max(100)
				.describe('Users, from users.search'),
			access: z
				.enum(['role', 'workspace_builder', 'global_builder', 'global_admin'])
				.describe(
					'What is given or taken. role is a role in one workspace, workspace_builder may build one workspace, global_builder all of them, global_admin may do everything',
				),
			workspace_id: workspaceId
				.optional()
				.describe('Workspace, for role and workspace_builder'),
			role_id: z
				.string()
				.max(200)
				.regex(/^[\w-]+$/)
				.optional()
				.describe(
					'For role: BASIC, POWER, ADMIN, or the id of a role of your own',
				),
		})
		.refine(
			(v) =>
				(v.role_id !== undefined) === (v.access === 'role') &&
				(v.workspace_id !== undefined) ===
					(v.access === 'role' || v.access === 'workspace_builder'),
			'role needs workspace_id and role_id, workspace_builder needs workspace_id, the others need neither',
		),
	'rows.create': z.strictObject({
		table_id: rowTable.describe('Table, from tables.search'),
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
		values: values.describe(
			'Values by column. Dates as 2026-12-24T08:00:00Z, relations as a list of row ids',
		),
	}),
	'rows.get': z.strictObject({
		table_id: tableId.describe('Table, from tables.search'),
		row_id: rowId.describe('Row, from rows.search'),
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
	}),
	'rows.update': z.strictObject({
		table_id: rowTable.describe('Table, from tables.search'),
		row_id: rowId.describe('Row, from rows.search'),
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
		values: values.describe(
			'New values by column. null empties one. A relation is replaced by the list given',
		),
	}),
	'rows.delete': z.strictObject({
		table_id: rowTable.describe('Table, from tables.search'),
		row_id: rowId.describe('Row, from rows.search'),
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
	}),
	'rows.search': z
		.strictObject({
			table_id: tableId.describe('Table, from tables.search'),
			workspace_id: workspaceId.describe(
				'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
			),
			filters: z
				.array(filter)
				.min(1)
				.max(50)
				.optional()
				.describe('Filters on columns'),
			match: z
				.enum(['all', 'any'])
				.optional()
				.describe(
					'Whether a row has to fit all filters or any of them. Left out, all',
				),
			sort_by: z.string().min(1).optional().describe('Column to sort by'),
			sort_order: z
				.enum(['ascending', 'descending'])
				.optional()
				.describe('Left out, ascending'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Rows per page, up to 1000. Left out, 100'),
			bookmark: z
				.union([z.string().min(1), z.number()])
				.optional()
				.describe(
					'Next page: bookmark of the last reply, with the same filters and order',
				),
		})
		.refine(
			(v) => v.sort_order === undefined || v.sort_by !== undefined,
			'sort_order needs sort_by',
		)
		.refine(
			(v) => v.match === undefined || v.filters !== undefined,
			'match needs filters',
		),
	'tables.create': z.strictObject({
		workspace_id: devId.describe(
			'Workspace in development, from workspaces.search',
		),
		name: z
			.string()
			.min(1)
			.describe('Name. Budibase allows the same name twice'),
		columns: z.array(newColumn).min(1).max(200).describe('Columns'),
		primary_display: columnName
			.optional()
			.describe(
				'Main column, shown where other tables refer to a row. Every row has to fill it. Left out, none',
			),
	}),
	'tables.get': z.strictObject({
		table_id: tableId.describe('Table, from tables.search'),
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
	}),
	'tables.update': z
		.strictObject({
			table_id: ownTable.describe(
				'Table, from tables.search. Not one of a connected database',
			),
			workspace_id: devId.describe(
				'Workspace in development, from workspaces.search',
			),
			name: z.string().min(1).optional().describe('New name'),
			primary_display: columnName
				.optional()
				.describe('New main column. Every row has to fill it'),
			add_columns: z
				.array(newColumn)
				.min(1)
				.max(200)
				.optional()
				.describe('Columns to add'),
		})
		.refine(
			(v) =>
				v.name !== undefined ||
				v.primary_display !== undefined ||
				v.add_columns !== undefined,
			'Give something to change',
		),
	'tables.updateColumn': z
		.strictObject({
			table_id: ownTable.describe(
				'Table, from tables.search. Not one of a connected database',
			),
			workspace_id: devId.describe(
				'Workspace in development, from workspaces.search',
			),
			column: columnName.describe('Column to change'),
			required: z
				.boolean()
				.optional()
				.describe(
					'Whether every row needs a value. Views have to show the column first',
				),
			options: z
				.array(z.string().min(1))
				.min(1)
				.max(500)
				.optional()
				.describe(
					'The whole new list of choices, for the types options and array',
				),
		})
		.refine(
			(v) => v.required !== undefined || v.options !== undefined,
			'Give required or options',
		),
	'tables.renameColumn': z.strictObject({
		table_id: ownTable.describe(
			'Table, from tables.search. Not one of a connected database',
		),
		workspace_id: devId.describe(
			'Workspace in development, from workspaces.search',
		),
		column: columnName.describe('Column to rename'),
		new_name: columnName.describe('New name'),
	}),
	'tables.deleteColumns': z.strictObject({
		table_id: ownTable.describe(
			'Table, from tables.search. Not one of a connected database',
		),
		workspace_id: devId.describe(
			'Workspace in development, from workspaces.search',
		),
		columns: z.array(columnName).min(1).max(100).describe('Columns to delete'),
	}),
	'tables.delete': z.strictObject({
		table_id: ownTable.describe(
			'Table, from tables.search. Not one of a connected database',
		),
		workspace_id: devId.describe(
			'Workspace in development, from workspaces.search',
		),
	}),
	'tables.search': z.strictObject({
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
		name: z.string().min(1).optional().describe('Start of the name'),
	}),
	'users.create': z.strictObject({
		email: z.email().describe('Email, which cannot be changed later'),
		password: z
			.string()
			.min(8)
			.max(512)
			.describe('First password, by default at least 12 characters'),
		first_name: z.string().min(1).optional().describe('First name'),
		last_name: z.string().min(1).optional().describe('Last name'),
		must_change_password: z
			.boolean()
			.optional()
			.describe(
				'Whether the user has to choose a new password at the first sign-in. Left out, true',
			),
	}),
	'users.get': z.strictObject({
		user_id: userId.describe('User, from users.search'),
	}),
	'users.update': z
		.strictObject({
			user_id: userId.describe('User, from users.search'),
			first_name: z.string().min(1).optional().describe('First name'),
			last_name: z.string().min(1).optional().describe('Last name'),
		})
		.refine(
			(v) => v.first_name !== undefined || v.last_name !== undefined,
			'Give a name',
		),
	'users.setPassword': z.strictObject({
		user_id: userId.describe('User, from users.search'),
		password: z
			.string()
			.min(8)
			.max(512)
			.describe('New password, by default at least 12 characters'),
		must_change_password: z
			.boolean()
			.optional()
			.describe(
				'Whether the user has to choose a new password at the next sign-in. Left out, true',
			),
	}),
	'users.delete': z.strictObject({
		user_id: userId.describe('User, from users.search'),
	}),
	'users.search': z.strictObject({
		email: z.string().min(1).optional().describe('Start of the email'),
	}),
	'views.create': z
		.strictObject({
			workspace_id: devId.describe(
				'Workspace in development, from workspaces.search',
			),
			table_id: tableId.describe('Table, from tables.search'),
			name: z
				.string()
				.min(1)
				.describe('Name, one that no other view of the table has'),
			columns: z
				.array(viewColumn)
				.min(1)
				.max(200)
				.describe('Columns to show, in this order'),
			calculations: z
				.array(calculation)
				.min(1)
				.max(20)
				.optional()
				.describe(
					'Results to calculate over the rows, such as a sum. The columns then are what the rows are grouped by',
				),
			filters: z
				.array(viewFilter)
				.min(1)
				.max(50)
				.optional()
				.describe('Only rows that fit these filters'),
			match: z
				.enum(['all', 'any'])
				.optional()
				.describe(
					'Whether a row has to fit all filters or any of them. Left out, all',
				),
			sort_by: z.string().min(1).optional().describe('Column to sort by'),
			sort_order: z
				.enum(['ascending', 'descending'])
				.optional()
				.describe('Left out, ascending'),
			primary_display: columnName
				.optional()
				.describe('Main column. Left out, none'),
		})
		.refine(
			(v) => v.sort_order === undefined || v.sort_by !== undefined,
			'sort_order needs sort_by',
		)
		.refine(
			(v) => v.match === undefined || v.filters !== undefined,
			'match needs filters',
		),
	'views.get': z.strictObject({
		view_id: viewId.describe('View, from views.search'),
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
	}),
	'views.update': z
		.strictObject({
			view_id: viewId.describe('View, from views.search'),
			workspace_id: devId.describe(
				'Workspace in development, from workspaces.search',
			),
			name: z.string().min(1).optional().describe('New name'),
			columns: z
				.array(viewColumn)
				.min(1)
				.max(200)
				.optional()
				.describe('The whole new list of columns, in this order'),
			calculations: z
				.array(calculation)
				.min(1)
				.max(20)
				.optional()
				.describe(
					'Results to calculate over the rows, such as a sum. The columns then are what the rows are grouped by',
				),
			filters: z
				.array(viewFilter)
				.min(0)
				.max(50)
				.optional()
				.describe(
					'The whole new list of filters. An empty list takes all away',
				),
			match: z
				.enum(['all', 'any'])
				.optional()
				.describe(
					'Whether a row has to fit all filters or any of them. Left out, all',
				),
			sort_by: z.string().min(1).optional().describe('Column to sort by'),
			sort_order: z
				.enum(['ascending', 'descending'])
				.optional()
				.describe('Left out, ascending'),
			primary_display: columnName.optional().describe('New main column'),
		})
		.refine(
			(v) =>
				v.name !== undefined ||
				v.columns !== undefined ||
				v.calculations !== undefined ||
				v.filters !== undefined ||
				v.sort_by !== undefined ||
				v.primary_display !== undefined,
			'Give something to change',
		)
		.refine(
			(v) => v.sort_order === undefined || v.sort_by !== undefined,
			'sort_order needs sort_by',
		)
		.refine(
			(v) => v.match === undefined || v.filters !== undefined,
			'match needs filters',
		),
	'views.delete': z.strictObject({
		view_id: viewId.describe('View, from views.search'),
		workspace_id: devId.describe(
			'Workspace in development, from workspaces.search',
		),
	}),
	'views.search': z.strictObject({
		workspace_id: workspaceId.describe(
			'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
		),
		name: z.string().min(1).optional().describe('Start of the name'),
	}),
	'rows.searchView': z
		.strictObject({
			view_id: viewId.describe('View, from views.search'),
			workspace_id: workspaceId.describe(
				'Workspace, from workspaces.search: app_dev_... for development, app_... for live data',
			),
			filters: z
				.array(filter)
				.min(1)
				.max(50)
				.optional()
				.describe('Filters on columns'),
			match: z
				.enum(['all', 'any'])
				.optional()
				.describe(
					'Whether a row has to fit all filters or any of them. Left out, all',
				),
			sort_by: z.string().min(1).optional().describe('Column to sort by'),
			sort_order: z
				.enum(['ascending', 'descending'])
				.optional()
				.describe('Left out, ascending'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.optional()
				.describe('Rows per page, up to 1000. Left out, 100'),
			bookmark: z
				.union([z.string().min(1), z.number()])
				.optional()
				.describe(
					'Next page: bookmark of the last reply, with the same filters and order',
				),
		})
		.refine(
			(v) => v.sort_order === undefined || v.sort_by !== undefined,
			'sort_order needs sort_by',
		)
		.refine(
			(v) => v.match === undefined || v.filters !== undefined,
			'match needs filters',
		),
	'workspaces.create': z.strictObject({
		name: z
			.string()
			.max(100)
			.regex(/^\w[\w ]*$/, 'Letters, numbers and spaces only')
			.describe('Name: letters, numbers and spaces'),
		url: z
			.string()
			.max(100)
			.regex(/^\/[a-z0-9-]+$/, 'An address such as /shop-orders')
			.optional()
			.describe('Address on the server. Left out, made from the name'),
	}),
	'workspaces.get': z.strictObject({
		workspace_id: workspaceId.describe('Workspace, from workspaces.search'),
	}),
	'workspaces.update': z
		.strictObject({
			workspace_id: devId.describe(
				'Workspace in development, from workspaces.search',
			),
			name: z
				.string()
				.max(100)
				.regex(/^\w[\w ]*$/, 'Letters, numbers and spaces only')
				.optional()
				.describe('New name. The address stays'),
			url: z
				.string()
				.max(100)
				.regex(/^\/[a-z0-9-]+$/, 'An address such as /shop-orders')
				.optional()
				.describe(
					'New address on the server. Links to the old one stop working after the next publish',
				),
		})
		.refine(
			(v) => v.name !== undefined || v.url !== undefined,
			'Give a name or a url',
		),
	'workspaces.delete': z.strictObject({
		workspace_id: devId.describe(
			'Workspace in development, from workspaces.search',
		),
	}),
	'workspaces.publish': z.strictObject({
		workspace_id: devId.describe(
			'Workspace in development, from workspaces.search',
		),
	}),
	'workspaces.unpublish': z.strictObject({
		workspace_id: devId.describe(
			'Workspace in development, from workspaces.search',
		),
	}),
	'workspaces.listGroups': z.strictObject({
		workspace_id: workspaceId.describe('Workspace, from workspaces.search'),
	}),
	'workspaces.search': z.strictObject({
		name: z.string().min(1).optional().describe('Start of the name'),
	}),
};

export const budibaseEndpointOutputSchemas = {
	'server.getMetrics': z.looseObject({
		metrics: z.array(
			z.looseObject({
				name: text.nullish(),
				value: count.nullish(),
				unlimited: flag.nullish(),
				description: text.nullish(),
			}),
		),
	}),
	'queries.read': z.looseObject({
		data: z.array(open).nullish(),
		pagination: open.nullish(),
	}),
	'queries.execute': z.looseObject({
		data: z.array(open).nullish(),
		pagination: open.nullish(),
	}),
	'queries.search': z.array(
		z.looseObject({
			_id: text.nullish(),
			datasourceId: text.nullish(),
			queryVerb: text.nullish(),
			name: text.nullish(),
			parameters: z
				.array(z.looseObject({ name: text.nullish(), default: open.nullish() }))
				.nullish(),
			fields: open.nullish(),
		}),
	),
	'roles.assign': z.looseObject({
		user_ids: z.array(text).nullish(),
		changed: flag.nullish(),
	}),
	'roles.unassign': z.looseObject({
		user_ids: z.array(text).nullish(),
		changed: flag.nullish(),
	}),
	'rows.create': z.looseObject({ row: open }),
	'rows.get': z.looseObject({ row: open }),
	'rows.update': z.looseObject({ row: open }),
	'rows.delete': z.looseObject({ message: text }),
	'rows.search': z.looseObject({
		rows: z.array(open),
		hasNextPage: flag.nullish(),
		bookmark: open.nullish(),
	}),
	'tables.create': z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		primaryDisplay: text.nullish(),
		connected_database: flag.nullish(),
		columns: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					externalType: text.nullish(),
					required: flag.nullish(),
					automatic: flag.nullish(),
					options: z.array(text).nullish(),
					formula: text.nullish(),
					date_only: flag.nullish(),
					to_table: text.nullish(),
					to_column: text.nullish(),
					relation: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'tables.get': z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		primaryDisplay: text.nullish(),
		connected_database: flag.nullish(),
		columns: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					externalType: text.nullish(),
					required: flag.nullish(),
					automatic: flag.nullish(),
					options: z.array(text).nullish(),
					formula: text.nullish(),
					date_only: flag.nullish(),
					to_table: text.nullish(),
					to_column: text.nullish(),
					relation: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'tables.update': z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		primaryDisplay: text.nullish(),
		connected_database: flag.nullish(),
		columns: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					externalType: text.nullish(),
					required: flag.nullish(),
					automatic: flag.nullish(),
					options: z.array(text).nullish(),
					formula: text.nullish(),
					date_only: flag.nullish(),
					to_table: text.nullish(),
					to_column: text.nullish(),
					relation: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'tables.updateColumn': z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		primaryDisplay: text.nullish(),
		connected_database: flag.nullish(),
		columns: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					externalType: text.nullish(),
					required: flag.nullish(),
					automatic: flag.nullish(),
					options: z.array(text).nullish(),
					formula: text.nullish(),
					date_only: flag.nullish(),
					to_table: text.nullish(),
					to_column: text.nullish(),
					relation: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'tables.renameColumn': z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		primaryDisplay: text.nullish(),
		connected_database: flag.nullish(),
		columns: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					externalType: text.nullish(),
					required: flag.nullish(),
					automatic: flag.nullish(),
					options: z.array(text).nullish(),
					formula: text.nullish(),
					date_only: flag.nullish(),
					to_table: text.nullish(),
					to_column: text.nullish(),
					relation: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'tables.deleteColumns': z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		primaryDisplay: text.nullish(),
		connected_database: flag.nullish(),
		columns: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					externalType: text.nullish(),
					required: flag.nullish(),
					automatic: flag.nullish(),
					options: z.array(text).nullish(),
					formula: text.nullish(),
					date_only: flag.nullish(),
					to_table: text.nullish(),
					to_column: text.nullish(),
					relation: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'tables.delete': z.looseObject({ message: text }),
	'tables.search': z.array(
		z.looseObject({
			_id: text.nullish(),
			name: text.nullish(),
			primaryDisplay: text.nullish(),
			connected_database: flag.nullish(),
			columns: z
				.array(
					z.looseObject({
						name: text.nullish(),
						type: text.nullish(),
						externalType: text.nullish(),
						required: flag.nullish(),
						automatic: flag.nullish(),
						options: z.array(text).nullish(),
						formula: text.nullish(),
						date_only: flag.nullish(),
						to_table: text.nullish(),
						to_column: text.nullish(),
						relation: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'users.create': z.looseObject({
		_id: text.nullish(),
		email: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		status: text.nullish(),
		roles: open.nullish(),
		builder: z
			.looseObject({ global: flag.nullish(), apps: z.array(text).nullish() })
			.nullish(),
		admin: z.looseObject({ global: flag.nullish() }).nullish(),
		userGroups: z.array(text).nullish(),
		forceResetPassword: flag.nullish(),
		message: text.nullish(),
	}),
	'users.get': z.looseObject({
		_id: text.nullish(),
		email: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		status: text.nullish(),
		roles: open.nullish(),
		builder: z
			.looseObject({ global: flag.nullish(), apps: z.array(text).nullish() })
			.nullish(),
		admin: z.looseObject({ global: flag.nullish() }).nullish(),
		userGroups: z.array(text).nullish(),
		forceResetPassword: flag.nullish(),
		message: text.nullish(),
	}),
	'users.update': z.looseObject({
		_id: text.nullish(),
		email: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		status: text.nullish(),
		roles: open.nullish(),
		builder: z
			.looseObject({ global: flag.nullish(), apps: z.array(text).nullish() })
			.nullish(),
		admin: z.looseObject({ global: flag.nullish() }).nullish(),
		userGroups: z.array(text).nullish(),
		forceResetPassword: flag.nullish(),
		message: text.nullish(),
	}),
	'users.setPassword': z.looseObject({
		_id: text.nullish(),
		email: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		status: text.nullish(),
		roles: open.nullish(),
		builder: z
			.looseObject({ global: flag.nullish(), apps: z.array(text).nullish() })
			.nullish(),
		admin: z.looseObject({ global: flag.nullish() }).nullish(),
		userGroups: z.array(text).nullish(),
		forceResetPassword: flag.nullish(),
		message: text.nullish(),
	}),
	'users.delete': z.looseObject({ message: text }),
	'users.search': z.array(
		z.looseObject({
			_id: text.nullish(),
			email: text.nullish(),
			firstName: text.nullish(),
			lastName: text.nullish(),
			status: text.nullish(),
			roles: open.nullish(),
			builder: z
				.looseObject({ global: flag.nullish(), apps: z.array(text).nullish() })
				.nullish(),
			admin: z.looseObject({ global: flag.nullish() }).nullish(),
			userGroups: z.array(text).nullish(),
			forceResetPassword: flag.nullish(),
			message: text.nullish(),
		}),
	),
	'views.create': z.looseObject({
		id: text,
		name: text.nullish(),
		type: text.nullish(),
		table_id: text.nullish(),
		primaryDisplay: text.nullish(),
		sort: z
			.looseObject({ field: text.nullish(), order: text.nullish() })
			.nullish(),
		columns: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					width: count.nullish(),
					read_only: flag.nullish(),
				}),
			)
			.nullish(),
		calculations: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					column: text.nullish(),
					distinct: flag.nullish(),
				}),
			)
			.nullish(),
		query: open.nullish(),
	}),
	'views.get': z.looseObject({
		id: text,
		name: text.nullish(),
		type: text.nullish(),
		table_id: text.nullish(),
		primaryDisplay: text.nullish(),
		sort: z
			.looseObject({ field: text.nullish(), order: text.nullish() })
			.nullish(),
		columns: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					width: count.nullish(),
					read_only: flag.nullish(),
				}),
			)
			.nullish(),
		calculations: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					column: text.nullish(),
					distinct: flag.nullish(),
				}),
			)
			.nullish(),
		query: open.nullish(),
	}),
	'views.update': z.looseObject({
		id: text,
		name: text.nullish(),
		type: text.nullish(),
		table_id: text.nullish(),
		primaryDisplay: text.nullish(),
		sort: z
			.looseObject({ field: text.nullish(), order: text.nullish() })
			.nullish(),
		columns: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					width: count.nullish(),
					read_only: flag.nullish(),
				}),
			)
			.nullish(),
		calculations: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					column: text.nullish(),
					distinct: flag.nullish(),
				}),
			)
			.nullish(),
		query: open.nullish(),
	}),
	'views.delete': z.looseObject({ message: text }).nullable(),
	'views.search': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			table_id: text.nullish(),
			primaryDisplay: text.nullish(),
			sort: z
				.looseObject({ field: text.nullish(), order: text.nullish() })
				.nullish(),
			columns: z
				.array(
					z.looseObject({
						name: text.nullish(),
						type: text.nullish(),
						width: count.nullish(),
						read_only: flag.nullish(),
					}),
				)
				.nullish(),
			calculations: z
				.array(
					z.looseObject({
						name: text.nullish(),
						type: text.nullish(),
						column: text.nullish(),
						distinct: flag.nullish(),
					}),
				)
				.nullish(),
			query: open.nullish(),
		}),
	),
	'rows.searchView': z.looseObject({
		rows: z.array(open),
		hasNextPage: flag.nullish(),
		bookmark: open.nullish(),
	}),
	'workspaces.create': z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		status: text.nullish(),
		version: text.nullish(),
	}),
	'workspaces.get': z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		status: text.nullish(),
		version: text.nullish(),
	}),
	'workspaces.update': z.looseObject({
		_id: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		status: text.nullish(),
		version: text.nullish(),
	}),
	'workspaces.delete': z.looseObject({ message: text }),
	'workspaces.publish': z.looseObject({ status: text }),
	'workspaces.unpublish': z.looseObject({ message: text }).nullable(),
	'workspaces.listGroups': z.array(
		z.looseObject({
			_id: text.nullish(),
			name: text.nullish(),
			isDefault: flag.nullish(),
			managedByScim: flag.nullish(),
		}),
	),
	'workspaces.search': z.array(
		z.looseObject({
			_id: text.nullish(),
			name: text.nullish(),
			url: text.nullish(),
			status: text.nullish(),
			version: text.nullish(),
		}),
	),
};
