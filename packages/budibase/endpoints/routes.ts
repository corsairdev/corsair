import type { Route } from '../transport';

// https://docs.budibase.com/reference
export const routes = {
	'server.getMetrics': {
		method: 'GET',
		path: '/metrics',
		reply: 'text',
		accept: '*/*',
		riskLevel: 'read',
		description:
			'Gives counts of users, workspaces, rows and queries, the limits of the licence, and the load of the server.',
	},
	'queries.read': {
		method: 'POST',
		path: '/queries/{query_id}',
		body: 'json',
		riskLevel: 'read',
		description:
			'Runs a saved query that is marked as a read and has no word in its SQL that changes something, and gives its rows. Others are refused, see queries.execute.',
	},
	'queries.execute': {
		method: 'POST',
		path: '/queries/{query_id}',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs any saved query, also one that adds, changes or deletes data in the connected database or service. For SQL that changes rows, Budibase says it worked also when no row fitted.',
	},
	'queries.search': {
		method: 'POST',
		path: '/queries/search',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists the saved queries of a workspace, with their text and parameters.',
	},
	'roles.assign': {
		method: 'POST',
		path: '/roles/assign',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives users a role in a workspace, in place of the one they had, or makes them builder or admin. Needs a paid licence of Budibase.',
	},
	'roles.unassign': {
		method: 'POST',
		path: '/roles/unassign',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes a role, or the builder or admin rights, from users. Without global_builder they cannot build single workspaces either. Leave out the user of this API key: without its rights the connection stops working. Needs a paid licence of Budibase.',
	},
	'rows.create': {
		method: 'POST',
		path: '/tables/{table_id}/rows',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a row. In a live workspace the automations for new rows run.',
	},
	'rows.get': {
		method: 'GET',
		path: '/tables/{table_id}/rows/{row_id}',
		query: ['workspace_id'],
		riskLevel: 'read',
		description: 'Gives one row, with the rows it refers to.',
	},
	'rows.update': {
		method: 'PUT',
		path: '/tables/{table_id}/rows/{row_id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the given columns of a row, the others stay. In a live workspace the automations for changed rows run.',
	},
	'rows.delete': {
		method: 'DELETE',
		path: '/tables/{table_id}/rows/{row_id}',
		query: ['workspace_id'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a row. In a live workspace the automations for deleted rows run.',
	},
	'rows.search': {
		method: 'POST',
		path: '/tables/{table_id}/rows/search',
		body: 'json',
		riskLevel: 'read',
		description: 'Finds rows of a table with filters, in pages.',
	},
	'tables.create': {
		method: 'POST',
		path: '/tables',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a table in the development workspace. The live one gets it with the next publish.',
	},
	'tables.get': {
		method: 'GET',
		path: '/tables/{table_id}',
		query: ['workspace_id'],
		riskLevel: 'read',
		description: 'Gives a table with its columns.',
	},
	'tables.update': {
		method: 'PUT',
		path: '/tables/{table_id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the name or main column of a table, or adds columns. Other columns, rows and views stay, but a view or column, with its data, that someone else adds at the same moment can be lost: Budibase has no version check for this. On every change of a table, Budibase also lets views without a main column of their own show the main column of the table.',
	},
	'tables.updateColumn': {
		method: 'PUT',
		path: '/tables/{table_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes whether a column is required, or replaces its list of options. Rows stay as they are, also those with an option that is gone.',
	},
	'tables.renameColumn': {
		method: 'PUT',
		path: '/tables/{table_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Renames a column, with its values and where views show it. Refused while a view filters, sorts or calculates with it. Screens and automations that use the old name have to be changed by hand. Do not take a rename back before the next publish: Budibase then makes another column the main one.',
	},
	'tables.deleteColumns': {
		method: 'PUT',
		path: '/tables/{table_id}',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes columns with everything in them. Refused while a view filters, sorts or calculates with one. With the next publish they go from the live workspace too.',
	},
	'tables.delete': {
		method: 'DELETE',
		path: '/tables/{table_id}',
		query: ['workspace_id'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a table with its rows and views, and the columns of other tables that refer to it. Refused while a view of another table filters, sorts or calculates with such a column.',
	},
	'tables.search': {
		method: 'POST',
		path: '/tables/search',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists the tables of a workspace with their columns, those of connected databases too.',
	},
	'users.create': {
		method: 'POST',
		path: '/users',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Creates a user who can sign in with this email and password. No email is sent, and there is no role in any workspace yet.',
	},
	'users.get': {
		method: 'GET',
		path: '/users/{user_id}',
		riskLevel: 'read',
		description: 'Gives a user with their roles.',
	},
	'users.update': {
		method: 'PUT',
		path: '/users/{user_id}',
		body: 'json',
		riskLevel: 'write',
		description: 'Changes the first or last name of a user.',
	},
	'users.setPassword': {
		method: 'PUT',
		path: '/users/{user_id}',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Gives a user a new password. The old one no longer works, but where they are signed in they stay signed in.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/users/{user_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a user and their access to all workspaces. The user of this API key cannot be deleted.',
	},
	'users.search': {
		method: 'POST',
		path: '/users/search',
		body: 'json',
		riskLevel: 'read',
		description: 'Lists all users, or those whose email starts with a text.',
	},
	'views.create': {
		method: 'POST',
		path: '/views',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a view of a table in the development workspace, with chosen columns and rows, or with calculations such as sums.',
	},
	'views.get': {
		method: 'GET',
		path: '/views/{view_id}',
		query: ['workspace_id'],
		riskLevel: 'read',
		description: 'Gives a view with its columns and filters.',
	},
	'views.update': {
		method: 'PUT',
		path: '/views/{view_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, order or main column of a view, or replaces its columns, calculations or filters. What is left out stays, only the row height goes back to normal.',
	},
	'views.delete': {
		method: 'DELETE',
		path: '/views/{view_id}',
		query: ['workspace_id'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a view. The rows stay in the table, screens that use the view stop working.',
	},
	'views.search': {
		method: 'POST',
		path: '/views/search',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists the views of all tables, with their columns and filters.',
	},
	'rows.searchView': {
		method: 'POST',
		path: '/views/{view_id}/rows/search',
		body: 'json',
		riskLevel: 'read',
		description:
			'Finds rows of a view, or the results of a view that calculates.',
	},
	'workspaces.create': {
		method: 'POST',
		path: '/workspaces',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates an empty workspace. Nobody sees it before it is published.',
	},
	'workspaces.get': {
		method: 'GET',
		path: '/workspaces/{workspace_id}',
		riskLevel: 'read',
		description: 'Gives the name, address and version of a workspace.',
	},
	'workspaces.update': {
		method: 'PUT',
		path: '/workspaces/{workspace_id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the name or address of a workspace in development. Live users see it after the next publish.',
	},
	'workspaces.delete': {
		method: 'DELETE',
		path: '/workspaces/{workspace_id}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a workspace: the development one, the live one, all rows and all files.',
	},
	'workspaces.publish': {
		method: 'POST',
		path: '/workspaces/{workspace_id}/publish',
		riskLevel: 'destructive',
		description:
			'Publishes everything in the development workspace to the live one: screens, tables, automations. Live rows stay as they are, rows made in development are not copied.',
	},
	'workspaces.unpublish': {
		method: 'POST',
		path: '/workspaces/{workspace_id}/unpublish',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes the live workspace offline, and its automations stop. The live rows are kept for the next publish.',
	},
	'workspaces.listGroups': {
		method: 'GET',
		path: '/workspaces/{workspace_id}/groups',
		riskLevel: 'read',
		description:
			'Lists the user groups that can use a workspace. Needs a paid licence of Budibase.',
	},
	'workspaces.search': {
		method: 'POST',
		path: '/workspaces/search',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists workspaces (called apps in older versions). A published one is listed twice: app_dev_... is the one people build in, app_... the live one with the live data.',
	},
} as const satisfies Record<string, Route>;
