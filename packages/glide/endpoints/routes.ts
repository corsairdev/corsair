export type Route = {
	method: 'GET' | 'HEAD' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	path: string;
	query: readonly string[];
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** Header name, and the input field that fills it. */
	headers?: Readonly<Record<string, string>>;
	/** How the vendor reads a list in the query. Repeated keys unless set. */
	lists?: 'csv' | 'brackets';
	/** Input field, and the name the vendor gives it in the query. */
	rename?: Readonly<Record<string, string>>;
	/** Input fields that travel as JSON text in the query. */
	json?: readonly string[];
	/** Values this operation always sends, so a riskier one can't be passed. */
	fixed?: Readonly<Record<string, string | number | boolean | null>>;
	host?: string;
	/** Media type of a reply that is not JSON. It comes back as text. */
	accept?: string;
	/** The reply says nothing beyond success. The operation returns null. */
	empty?: true;
	/** The version of the table comes back beside the reply. */
	etag?: true;
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'tables.list': {
		method: 'GET',
		path: '/tables',
		query: [],
		riskLevel: 'read',
		description: 'List the Big Tables of the team.',
	},
	'tables.getVersion': {
		method: 'HEAD',
		path: '/tables/{tableID}/rows',
		query: [],
		riskLevel: 'read',
		description:
			'Read the version of a table, to see whether its data changed. It costs nothing.',
		etag: true,
	},
	'tables.create': {
		method: 'POST',
		path: '/tables',
		query: ['onSchemaError'],
		riskLevel: 'write',
		description: 'Create a Big Table, with or without rows.',
		headers: { 'x-glide-asynchronous': 'asynchronous' },
	},
	'tables.importFromUrl': {
		method: 'POST',
		path: '/tables/import',
		query: ['onSchemaError'],
		riskLevel: 'write',
		description:
			'Create a Big Table from a CSV or TSV file at a public address.',
	},
	'tables.overwrite': {
		method: 'PUT',
		path: '/tables/{tableID}',
		query: ['onSchemaError'],
		riskLevel: 'destructive',
		description:
			'Delete all rows of a Big Table and put new ones in. An empty list of rows clears the table. User-specific columns are cleared too, and a schema replaces the columns.',
		headers: { 'If-Match': 'version', 'x-glide-asynchronous': 'asynchronous' },
	},
	'rows.list': {
		method: 'GET',
		path: '/tables/{tableID}/rows',
		query: ['limit', 'continuation'],
		riskLevel: 'read',
		description:
			'Read rows of a Big Table. Pass continuation back for more, until it is missing: a page can hold fewer rows than the limit.',
		etag: true,
	},
	'rows.get': {
		method: 'GET',
		path: '/tables/{tableID}/rows/{rowID}',
		query: [],
		riskLevel: 'read',
		description: 'Read one row by its ID.',
		etag: true,
	},
	'rows.add': {
		method: 'POST',
		path: '/tables/{tableID}/rows',
		query: ['onSchemaError'],
		riskLevel: 'write',
		description:
			'Add rows to a Big Table. People who use the app see them. The IDs come back in the same order.',
	},
	'rows.update': {
		method: 'PATCH',
		path: '/tables/{tableID}/rows/{rowID}',
		query: ['onSchemaError'],
		riskLevel: 'write',
		description: 'Change a row. Columns you leave out stay.',
		headers: { 'If-Match': 'version' },
		empty: true,
	},
	'rows.delete': {
		method: 'DELETE',
		path: '/tables/{tableID}/rows/{rowID}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a row. Glide does not say so if the row does not exist.',
		empty: true,
	},
	'jobs.get': {
		method: 'GET',
		path: '/jobs/{jobID}',
		query: [],
		riskLevel: 'read',
		description: 'Read whether a background job is finished, and its result.',
	},
	'stashes.put': {
		method: 'PUT',
		path: '/stashes/{stashID}/{serial}',
		query: [],
		riskLevel: 'write',
		description:
			'Save a part of a large set of rows for later. No table changes until you pass the stash to rows.add, tables.create or tables.overwrite.',
		empty: true,
	},
	'stashes.delete': {
		method: 'DELETE',
		path: '/stashes/{stashID}',
		query: [],
		riskLevel: 'destructive',
		description:
			'Delete a stash with all rows in it. Tables that already got the rows keep them.',
		empty: true,
	},
} as const satisfies Record<string, Route>;
