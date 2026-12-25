export type Route = {
	method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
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
	/** The reply is a file. It comes back as bytes. */
	binary?: true;
};

export const routes = {
	'solutions.list': {
		method: 'GET',
		path: '/solutions/',
		query: ['fields'],
		riskLevel: 'read',
		description: 'List the solutions of the workspace.',
	},
	'solutions.get': {
		method: 'GET',
		path: '/solutions/{solutionId}/',
		query: [],
		riskLevel: 'read',
		description: 'Read one solution with its permissions and counts.',
	},
	'solutions.create': {
		method: 'POST',
		path: '/solutions/',
		query: [],
		riskLevel: 'write',
		description: 'Create an empty solution.',
	},
	'solutions.isNameFree': {
		method: 'POST',
		path: '/solutions/validate_name_uniqueness/',
		query: [],
		riskLevel: 'read',
		description: 'Check whether a solution name is still free.',
	},
	'solutions.duplicate': {
		method: 'POST',
		path: '/solutions/duplicate/',
		query: [],
		riskLevel: 'write',
		description:
			'Copy a solution within the workspace. The reply is empty: find the copy with solutions.list. SmartSuite does not say whether its automations are copied switched on, so check them there.',
		empty: true,
	},
	'solutions.copyToWorkspace': {
		method: 'POST',
		path: '/solutions/duplicate/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Copy a solution to another workspace, where other people can see it.',
		empty: true,
	},
	'tables.list': {
		method: 'GET',
		path: '/applications/',
		query: ['solution', 'fields'],
		riskLevel: 'read',
		description:
			'List the tables of the workspace or of one solution, with their fields.',
	},
	'tables.get': {
		method: 'GET',
		path: '/applications/{tableId}/',
		query: ['fields'],
		riskLevel: 'read',
		description:
			'Read a table with its fields. Records use the slug of each field.',
	},
	'tables.create': {
		method: 'POST',
		path: '/applications/',
		query: [],
		riskLevel: 'write',
		description: 'Create a table in a solution, with at least one field.',
	},
	'fields.create': {
		method: 'POST',
		path: '/applications/{tableId}/add_field/',
		query: [],
		riskLevel: 'write',
		description:
			'Add a field at the end of a table. The reply is empty: read the field with tables.get.',
		empty: true,
	},
	'fields.createMany': {
		method: 'POST',
		path: '/applications/{tableId}/bulk-add-fields/',
		query: [],
		riskLevel: 'write',
		description:
			'Add several fields to a table. Files, formulas, checklists and some other types only work one at a time.',
		empty: true,
	},
	'fields.update': {
		method: 'PUT',
		path: '/applications/{tableId}/change_field/',
		query: ['set_is_migrating'],
		riskLevel: 'destructive',
		description:
			'Change a field. Send it whole, with every setting from tables.get: settings you leave out are lost. Changing the type changes the stored values. Without set_is_migrating such a change succeeds and changes nothing.',
		empty: true,
	},
	'fields.delete': {
		method: 'POST',
		path: '/applications/{tableId}/delete_field/',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a field with its values in all records.',
	},
	'records.list': {
		method: 'POST',
		path: '/applications/{tableId}/records/list/',
		query: ['limit', 'offset', 'all'],
		riskLevel: 'read',
		description:
			'List or search the records of a table. Filter and sort by field slug, which tables.get shows. No records can also mean a wrong slug or comparison in the filter.',
	},
	'records.get': {
		method: 'GET',
		path: '/applications/{tableId}/records/{recordId}/',
		query: ['hydrated'],
		riskLevel: 'read',
		description: 'Read one record. Fields without a value are left out.',
	},
	'records.listDeleted': {
		method: 'POST',
		path: '/deleted-records/',
		query: ['preview'],
		riskLevel: 'read',
		description:
			'List the deleted records of a solution. records.restore brings one back.',
	},
	'records.create': {
		method: 'POST',
		path: '/applications/{tableId}/records/',
		query: [],
		riskLevel: 'write',
		description:
			'Add a record to a table. Automations of the workspace can run, and assigning someone can notify them.',
	},
	'records.createMany': {
		method: 'POST',
		path: '/applications/{tableId}/records/bulk/',
		query: [],
		riskLevel: 'write',
		description:
			'Add up to 25 records. SmartSuite does not check here that required fields are filled. Automations of the workspace can run, and assigning someone can notify them.',
	},
	'records.update': {
		method: 'PATCH',
		path: '/applications/{tableId}/records/{recordId}/',
		query: [],
		riskLevel: 'write',
		description:
			'Change a record. Fields you leave out stay. A list you send, such as people, links or choices, is sent as the whole value: SmartSuite does not say that it adds to the stored one. Automations of the workspace can run, and assigning someone can notify them.',
	},
	'records.updateMany': {
		method: 'PATCH',
		path: '/applications/{tableId}/records/bulk/',
		query: [],
		riskLevel: 'write',
		description:
			'Change up to 25 records. Fields you leave out stay. A list you send, such as people, links or choices, is sent as the whole value: SmartSuite does not say that it adds to the stored one. IDs that do not exist are skipped without an error, so compare the IDs in the reply. Automations of the workspace can run, and assigning someone can notify them.',
	},
	'records.replace': {
		method: 'PUT',
		path: '/applications/{tableId}/records/{recordId}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace a record. Every field you leave out is cleared. records.update keeps them. Automations of the workspace can run, and assigning someone can notify them.',
	},
	'records.replaceMany': {
		method: 'PUT',
		path: '/applications/{tableId}/records/bulk/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Replace up to 25 records. Every field you leave out is cleared in each of them. Compare the IDs in the reply with yours: SmartSuite skips unknown ones without an error. Automations of the workspace can run, and assigning someone can notify them.',
	},
	'records.delete': {
		method: 'DELETE',
		path: '/applications/{tableId}/records/{recordId}/',
		query: [],
		riskLevel: 'destructive',
		description: 'Move a record to the trash. records.restore brings it back.',
	},
	'records.deleteMany': {
		method: 'PATCH',
		path: '/applications/{tableId}/records/bulk_delete/',
		query: ['fields'],
		riskLevel: 'destructive',
		description:
			'Move up to 25 records to the trash. records.restore brings them back. Compare the IDs in the reply with yours: SmartSuite skips unknown ones without an error on updates, and does not say what it does here.',
	},
	'records.restore': {
		method: 'POST',
		path: '/applications/{tableId}/records/{recordId}/restore/',
		query: [],
		riskLevel: 'write',
		description:
			'Bring a deleted record back. SmartSuite adds "(Restored)" to its title.',
		fixed: {},
	},
	'files.attach': {
		method: 'PATCH',
		path: '/applications/{tableId}/records/{recordId}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Put files from public links in a files field of a record. SmartSuite does not say whether files already in the field stay, so read the record first.',
	},
	'files.createPublicUrl': {
		method: 'GET',
		path: '/shared-files/{fileHandle}/url/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Get a public link to a file. Anyone with the link can open the file, for 20 years.',
	},
	'comments.list': {
		method: 'GET',
		path: '/comments/',
		query: ['record', 'application', 'solution'],
		riskLevel: 'read',
		description:
			'List the comments on a record, a table or a solution. Without any of them you get all comments of the workspace.',
	},
	'comments.create': {
		method: 'POST',
		path: '/comments/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a comment to a record, or answer one. Members who can see the record can read it, and its followers may get a notification.',
	},
	'comments.assign': {
		method: 'POST',
		path: '/comments/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Add a comment to a record and assign it to a member, who gets it as a task.',
	},
	'views.create': {
		method: 'POST',
		path: '/reports/',
		query: [],
		riskLevel: 'write',
		description: 'Create a view of a table. is_private keeps it to yourself.',
		fixed: { sharing_enabled: false },
	},
	'views.createShared': {
		method: 'POST',
		path: '/reports/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a view of a table and share it by a public link without a password. Set a password in SmartSuite itself, so it is not kept with the approval.',
	},
	'views.listRecords': {
		method: 'GET',
		path: '/applications/{tableId}/records-for-report/',
		query: ['report', 'with_empty_values'],
		riskLevel: 'read',
		description:
			'Read the records that a view shows, with its filter and sort.',
	},
	'members.list': {
		method: 'POST',
		path: '/members/list/',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the people in the workspace.',
	},
	'members.updateProfile': {
		method: 'PATCH',
		path: '/members/{memberId}/',
		query: [],
		riskLevel: 'write',
		description:
			'Change the profile of a member: job, department, texts, language or social links.',
	},
	'members.update': {
		method: 'PATCH',
		path: '/members/{memberId}/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change any field of a member, including email, role and status, which decide who gets in and what they can do.',
	},
	'teams.list': {
		method: 'POST',
		path: '/teams/list/',
		query: ['limit', 'offset'],
		riskLevel: 'read',
		description: 'List the teams of the workspace with their members.',
	},
	'teams.create': {
		method: 'POST',
		path: '/teams/',
		query: [],
		riskLevel: 'destructive',
		description:
			'Create a team. Its members get the access that solutions give the team.',
	},
	'webhooks.list': {
		method: 'POST',
		path: '/ListWebhooks',
		query: [],
		riskLevel: 'read',
		description:
			'List the webhooks of a solution. SmartSuite does not sign them.',
		host: 'https://webhooks.smartsuite.com/smartsuite.webhooks.engine.Webhooks',
	},
	'webhooks.get': {
		method: 'POST',
		path: '/GetWebhook',
		query: [],
		riskLevel: 'read',
		description: 'Read one webhook with its state.',
		host: 'https://webhooks.smartsuite.com/smartsuite.webhooks.engine.Webhooks',
	},
	'webhooks.listEvents': {
		method: 'POST',
		path: '/ListEvents',
		query: [],
		riskLevel: 'read',
		description:
			'Read the record changes a webhook collected, with new and old values. Read them once every 7 days, or SmartSuite switches the webhook off and later deletes it.',
		host: 'https://webhooks.smartsuite.com/smartsuite.webhooks.engine.Webhooks',
	},
	'webhooks.create': {
		method: 'POST',
		path: '/CreateWebhook',
		query: [],
		riskLevel: 'destructive',
		description:
			'Collect record changes of a solution, and ping an address of yours. If this waits for approval, the whole address is stored with the request. The ping only says that something changed: read it with webhooks.listEvents.',
		host: 'https://webhooks.smartsuite.com/smartsuite.webhooks.engine.Webhooks',
	},
	'webhooks.update': {
		method: 'POST',
		path: '/UpdateWebhook',
		query: [],
		riskLevel: 'destructive',
		description:
			'Change a webhook. Send it whole, with its address: SmartSuite refuses a part, and replies show only the host of the address.',
		host: 'https://webhooks.smartsuite.com/smartsuite.webhooks.engine.Webhooks',
	},
	'webhooks.delete': {
		method: 'POST',
		path: '/DeleteWebhook',
		query: [],
		riskLevel: 'destructive',
		description: 'Delete a webhook with all events it collected.',
		host: 'https://webhooks.smartsuite.com/smartsuite.webhooks.engine.Webhooks',
		empty: true,
	},
} as const satisfies Record<string, Route>;
