export type Route = {
	path: string;
	riskLevel: 'read' | 'write' | 'destructive';
	description: string;
	/** The form field that holds a JSON list of records. */
	records?: string;
	/** What an answer without an error looks like. */
	shape: 'one' | 'all' | 'page' | 'batch';
};

export const routes = {
	'account.get': {
		path: '/account/get.php',
		shape: 'one',
		riskLevel: 'read',
		description:
			'Read your account, with the time each section last changed. Check these times before you read a section again.',
	},
	'tasks.list': {
		path: '/tasks/get.php',
		shape: 'page',
		riskLevel: 'read',
		description:
			'List tasks. Set comp to 0 for open ones or 1 for finished ones, and after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more.',
	},
	'tasks.listDeleted': {
		path: '/tasks/deleted.php',
		shape: 'page',
		riskLevel: 'read',
		description: 'List the IDs of tasks deleted since a time.',
	},
	'tasks.listSavedSearches': {
		path: '/tasks/search.php',
		shape: 'all',
		riskLevel: 'read',
		description: 'List the searches you saved in Toodledo, with their rules.',
	},
	'tasks.create': {
		path: '/tasks/add.php',
		shape: 'batch',
		records: 'tasks',
		riskLevel: 'write',
		description:
			'Add tasks. You can send 50 at once. The reply lists what was saved and what was not.',
	},
	'tasks.update': {
		path: '/tasks/edit.php',
		shape: 'batch',
		records: 'tasks',
		riskLevel: 'write',
		description:
			'Edit tasks. Fields left out keep their values. To finish one, set completed, and set reschedule so that a repeating task moves to its next date. You can send 50 at once. The reply lists what was saved and what was not.',
	},
	'tasks.delete': {
		path: '/tasks/delete.php',
		shape: 'batch',
		records: 'tasks',
		riskLevel: 'destructive',
		description: 'Delete tasks for good. You can send 50 at once.',
	},
	'folders.list': {
		path: '/folders/get.php',
		shape: 'all',
		riskLevel: 'read',
		description: 'List folders.',
	},
	'folders.create': {
		path: '/folders/add.php',
		shape: 'one',
		riskLevel: 'write',
		description:
			'Add a folder. Its name must be new. Set private to hide it from people you share with.',
	},
	'folders.update': {
		path: '/folders/edit.php',
		shape: 'one',
		riskLevel: 'write',
		description:
			'Edit a folder. Fields left out keep their values. Sending the values it already has is refused.',
	},
	'folders.setPrivate': {
		path: '/folders/edit.php',
		shape: 'one',
		riskLevel: 'destructive',
		description:
			'Choose whether a folder stays private. When it is not, the people you share with can see it.',
	},
	'folders.delete': {
		path: '/folders/delete.php',
		shape: 'one',
		riskLevel: 'destructive',
		description:
			'Delete a folder for good. What was in it stays, without a folder.',
	},
	'contexts.list': {
		path: '/contexts/get.php',
		shape: 'all',
		riskLevel: 'read',
		description: 'List contexts.',
	},
	'contexts.create': {
		path: '/contexts/add.php',
		shape: 'one',
		riskLevel: 'write',
		description:
			'Add a context. Its name must be new. Set private to hide it from people you share with.',
	},
	'contexts.update': {
		path: '/contexts/edit.php',
		shape: 'one',
		riskLevel: 'write',
		description:
			'Edit a context. Fields left out keep their values. Sending the values it already has is refused.',
	},
	'contexts.setPrivate': {
		path: '/contexts/edit.php',
		shape: 'one',
		riskLevel: 'destructive',
		description:
			'Choose whether a context stays private. When it is not, the people you share with can see it.',
	},
	'contexts.delete': {
		path: '/contexts/delete.php',
		shape: 'one',
		riskLevel: 'destructive',
		description:
			'Delete a context for good. What was in it stays, without a context.',
	},
	'goals.list': {
		path: '/goals/get.php',
		shape: 'all',
		riskLevel: 'read',
		description: 'List goals.',
	},
	'goals.create': {
		path: '/goals/add.php',
		shape: 'one',
		riskLevel: 'write',
		description:
			'Add a goal. Its name must be new. Set private to hide it from people you share with.',
	},
	'goals.update': {
		path: '/goals/edit.php',
		shape: 'one',
		riskLevel: 'write',
		description:
			'Edit a goal. Fields left out keep their values. Sending the values it already has is refused.',
	},
	'goals.setPrivate': {
		path: '/goals/edit.php',
		shape: 'one',
		riskLevel: 'destructive',
		description:
			'Choose whether a goal stays private. When it is not, the people you share with can see it.',
	},
	'goals.delete': {
		path: '/goals/delete.php',
		shape: 'one',
		riskLevel: 'destructive',
		description:
			'Delete a goal for good. What was in it stays, without a goal.',
	},
	'locations.list': {
		path: '/locations/get.php',
		shape: 'all',
		riskLevel: 'read',
		description: 'List locations.',
	},
	'locations.create': {
		path: '/locations/add.php',
		shape: 'one',
		riskLevel: 'write',
		description: 'Add a location. Its name must be new.',
	},
	'locations.update': {
		path: '/locations/edit.php',
		shape: 'one',
		riskLevel: 'write',
		description:
			'Edit a location. Fields left out keep their values. Sending the values it already has is refused.',
	},
	'locations.delete': {
		path: '/locations/delete.php',
		shape: 'one',
		riskLevel: 'destructive',
		description:
			'Delete a location for good. What was in it stays, without a location.',
	},
	'notes.list': {
		path: '/notes/get.php',
		shape: 'page',
		riskLevel: 'read',
		description:
			'List notes. Set after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more.',
	},
	'notes.listDeleted': {
		path: '/notes/deleted.php',
		shape: 'page',
		riskLevel: 'read',
		description: 'List the IDs of notes deleted since a time.',
	},
	'notes.create': {
		path: '/notes/add.php',
		shape: 'batch',
		records: 'notes',
		riskLevel: 'write',
		description:
			'Add notes. You can send 50 at once. The reply lists what was saved and what was not.',
	},
	'notes.update': {
		path: '/notes/edit.php',
		shape: 'batch',
		records: 'notes',
		riskLevel: 'write',
		description:
			'Edit notes. Fields left out keep their values, and text replaces the whole text. You can send 50 at once. The reply lists what was saved and what was not.',
	},
	'notes.delete': {
		path: '/notes/delete.php',
		shape: 'batch',
		records: 'notes',
		riskLevel: 'destructive',
		description: 'Delete notes for good. You can send 50 at once.',
	},
	'outlines.list': {
		path: '/outlines/get.php',
		shape: 'page',
		riskLevel: 'read',
		description:
			'List outlines. Set after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more.',
	},
	'outlines.listDeleted': {
		path: '/outlines/deleted.php',
		shape: 'page',
		riskLevel: 'read',
		description: 'List the IDs of outlines deleted since a time.',
	},
	'outlines.create': {
		path: '/outlines/add.php',
		shape: 'batch',
		records: 'outlines',
		riskLevel: 'write',
		description:
			'Add outlines. Give each one a ref of your own, so it is not added twice. You can send 50 at once. The reply lists what was saved and what was not.',
	},
	'outlines.update': {
		path: '/outlines/edit.php',
		shape: 'batch',
		records: 'outlines',
		riskLevel: 'write',
		description:
			'Edit the title, note or keywords of outlines. Read it first and send its version, so you do not write over a newer one. Use outlines.replaceNodes for the lines.',
	},
	'outlines.replaceNodes': {
		path: '/outlines/edit.php',
		shape: 'batch',
		records: 'outlines',
		riskLevel: 'destructive',
		description:
			'Replace all the lines of outlines. Lines you leave out are deleted. Read it first and send its version, so you do not write over a newer one.',
	},
	'outlines.delete': {
		path: '/outlines/delete.php',
		shape: 'batch',
		records: 'outlines',
		riskLevel: 'destructive',
		description: 'Delete outlines for good. You can send 50 at once.',
	},
	'lists.list': {
		path: '/lists/get.php',
		shape: 'page',
		riskLevel: 'read',
		description:
			'List lists. Set after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more.',
	},
	'lists.listDeleted': {
		path: '/lists/deleted.php',
		shape: 'page',
		riskLevel: 'read',
		description: 'List the IDs of lists deleted since a time.',
	},
	'lists.create': {
		path: '/lists/add.php',
		shape: 'batch',
		records: 'lists',
		riskLevel: 'write',
		description:
			'Add custom lists with their columns. Column type 19 is short text, 1 a checkbox, 3 a date, 13 a whole number and 21 a web address. Give each list a ref of your own, so it is not added twice. You can send 50 at once. The reply lists what was saved and what was not.',
	},
	'lists.update': {
		path: '/lists/edit.php',
		shape: 'batch',
		records: 'lists',
		riskLevel: 'write',
		description:
			'Edit the title, note or keywords of lists. Read it first and send its version, so you do not write over a newer one. Use lists.setColumns for the columns.',
	},
	'lists.setColumns': {
		path: '/lists/edit.php',
		shape: 'batch',
		records: 'lists',
		riskLevel: 'destructive',
		description:
			'Replace the columns of lists. Leaving a column out deletes what the rows hold in it, so send the id of each one you keep. Read it first and send its version, so you do not write over a newer one.',
	},
	'lists.delete': {
		path: '/lists/delete.php',
		shape: 'batch',
		records: 'lists',
		riskLevel: 'destructive',
		description: 'Delete lists for good. You can send 50 at once.',
	},
	'rows.list': {
		path: '/rows/get.php',
		shape: 'page',
		riskLevel: 'read',
		description:
			'List rows. Set after to a time for what changed since. You get up to 1,000 at a time. Raise start by num to read more.',
	},
	'rows.listDeleted': {
		path: '/rows/deleted.php',
		shape: 'page',
		riskLevel: 'read',
		description: 'List the IDs of rows deleted since a time.',
	},
	'rows.create': {
		path: '/rows/add.php',
		shape: 'batch',
		records: 'rows',
		riskLevel: 'write',
		description:
			'Add rows to custom lists. A cell key is c and the column ID, such as c1. Give each row a ref of your own, so it is not added twice. You can send 50 at once. The reply lists what was saved and what was not.',
	},
	'rows.update': {
		path: '/rows/edit.php',
		shape: 'batch',
		records: 'rows',
		riskLevel: 'destructive',
		description:
			'Replace the cells of rows. Toodledo does not say what happens to cells you leave out, so read the row first and send them all with its version.',
	},
	'rows.delete': {
		path: '/rows/delete.php',
		shape: 'batch',
		records: 'rows',
		riskLevel: 'destructive',
		description:
			'Delete rows of custom lists for good. You can send 50 at once.',
	},
} as const satisfies Record<string, Route>;
