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
	'queries.execute': {
		method: 'POST',
		path: '/queries/{query_id}',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs a saved query, with everything its maker put into it. Budibase cannot say whether it only reads, also when it is marked as a read. For SQL that changes rows, Budibase says it worked also when no row fitted. For a web service, a refusal comes back as data: read it before you call this done. Budibase sends a failed request twice.',
	},
	'queries.search': {
		method: 'POST',
		path: '/queries/search',
		body: 'json',
		riskLevel: 'read',
		description:
			'Lists the saved queries of a workspace with their kind and parameters. SQL is shown up to its first quoted text or comment, and of a web address only the server, because the rest can hold secrets.',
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
		description:
			'Gives one row, with the rows it refers to. In a connected database, at most 500 of each relation are shown.',
	},
	'rows.update': {
		method: 'PUT',
		path: '/tables/{table_id}/rows/{row_id}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the given columns of a row, the others stay. A relation is replaced by the list given, and rows.search shows only 500 of its rows, so sending back what it showed can cut the rest. In a connected database, a row with a relation of 500 or more is refused unless that relation is given: Budibase would cut it with any change. In a live workspace the automations for changed rows run.',
	},
	'rows.delete': {
		method: 'DELETE',
		path: '/tables/{table_id}/rows/{row_id}',
		query: ['workspace_id'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a row, with its files and its links in other rows. In a live workspace the automations for deleted rows run.',
	},
	'rows.search': {
		method: 'POST',
		path: '/tables/{table_id}/rows/search',
		body: 'json',
		riskLevel: 'read',
		description:
			'Finds rows of a table with filters, in pages. Of a relation, at most 500 rows are shown: rows.get gives more, if the table is one of Budibase itself.',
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
			'Changes the name or main column of a table, or adds columns. Refused while a static formula of another table uses rows of this one, because Budibase would stop keeping it up to date. Other columns, rows and views stay, but views from old versions of Budibase, which views.search does not list, are lost, and so can be a view or column, with its data, that someone else adds at the same moment: Budibase has no version check for this. On every change of a table, Budibase also lets views without a main column of their own show the main column of the table.',
	},
	'tables.updateColumn': {
		method: 'PUT',
		path: '/tables/{table_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes whether a column is required, or replaces its list of options. Rows stay as they are, also those with an option that is gone. Refused while a static formula of another table uses rows of this one.',
	},
	'tables.renameColumn': {
		method: 'PUT',
		path: '/tables/{table_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Renames a column, with its values and where views show it. Refused while a view filters, sorts or calculates with it, a formula names it, or a static formula of another table uses rows of this one. Screens and automations that use the old name have to be changed by hand. Do not take a rename back before the next publish: Budibase then makes another column the main one.',
	},
	'tables.deleteColumns': {
		method: 'PUT',
		path: '/tables/{table_id}',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes columns with everything in them. Refused while a view filters, sorts or calculates with one, a formula names one, or a static formula of another table uses rows of this one. With the next publish they go from the live workspace too.',
	},
	'tables.delete': {
		method: 'DELETE',
		path: '/tables/{table_id}',
		query: ['workspace_id'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a table with its rows and views, and the columns of other tables that refer to it. Refused while a view or formula of another table uses such a column. Its row actions are deleted too. With the next publish the live table goes with all its rows. In Budibase 4.6.0 it stays when a column was renamed after the first publish, in it or in a table it is related to.',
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
			'Creates a user who can sign in with this email and password. No email is sent. Where the server has a default group, the user joins it and gets its roles: check userGroups in the reply.',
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
			'Creates a view of a table in the development workspace, with chosen columns and rows, or with calculations such as sums. A name in use is refused, but a view with this name that someone else makes at the same moment is replaced.',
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
			'Copies the design in development to the live workspace: screens, tables, automations. Apps and automations that are switched off stay off, on the first publish also those never switched on: that is done in the builder, so do not call a workspace live before checking it. Rows made in development are not copied. Live rows stay, but columns renamed or deleted in development change there too, and tables deleted there disappear with their rows (for an exception see tables.delete).',
	},
	'workspaces.unpublish': {
		method: 'POST',
		path: '/workspaces/{workspace_id}/unpublish',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes the live workspace offline. Unpublishing switches every app and automation off. Publishing does not switch them on again: that is done in the builder. The live rows are kept for the next publish.',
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
