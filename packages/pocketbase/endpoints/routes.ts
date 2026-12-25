import type { Route } from '../transport';

// https://pocketbase.io/docs/api-records/
export const routes = {
	'records.list': {
		method: 'GET',
		path: '/collections/{collection}/records',
		query: [
			'page',
			'perPage',
			'sort',
			'filter',
			'expand',
			'fields',
			'skipTotal',
		],
		own: true,
		riskLevel: 'read',
		description:
			'List records of a collection, with a filter, sorting and paging. A new page has the same filter and sort.',
	},
	'records.create': {
		method: 'POST',
		path: '/collections/{collection}/records',
		query: ['expand', 'fields'],
		body: 'json',
		own: true,
		whole: true,
		riskLevel: 'write',
		description:
			'Create a record, also with files. A field the collection does not have is refused, and accounts are made with accounts.create. Where the rules of the collection let everyone read, the record is public at once. Hooks on the server may run, and could message someone.',
	},
	'accounts.create': {
		method: 'POST',
		path: '/collections/{collection}/records',
		query: ['fields'],
		body: 'json',
		own: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Create an account that can sign in. In _superusers it is an administrator of the whole server.',
	},
	'records.get': {
		method: 'GET',
		path: '/collections/{collection}/records/{id}',
		query: ['expand', 'fields'],
		own: true,
		riskLevel: 'read',
		description:
			'Get one record. File fields hold names, which files.download takes.',
	},
	'records.update': {
		method: 'PATCH',
		path: '/collections/{collection}/records/{id}',
		query: ['expand', 'fields'],
		body: 'json',
		own: true,
		whole: true,
		riskLevel: 'write',
		description:
			'Change fields of a record. The rest stays. name+ and name- add to and take from a number or a list, and +name puts items in front. Files go through records.updateFiles and sign-in fields through accounts.update. Hooks on the server may run, and could message someone.',
	},
	'records.updateFiles': {
		method: 'PATCH',
		path: '/collections/{collection}/records/{id}',
		query: ['expand', 'fields'],
		body: 'json',
		own: true,
		whole: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Add, replace or remove files of a record. A file that is replaced or removed is deleted from the server.',
	},
	'accounts.update': {
		method: 'PATCH',
		path: '/collections/{collection}/records/{id}',
		query: ['fields'],
		body: 'json',
		own: true,
		whole: true,
		riskLevel: 'destructive',
		description:
			'Change how an account signs in. A new password or email address signs it out everywhere, and ends its tokens. For _superusers that includes the token this connection uses, when it belongs to that account.',
	},
	'records.delete': {
		method: 'DELETE',
		path: '/collections/{collection}/records/{id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a record and its files. Records that point to it with cascade delete go too, and other relations lose the link. On an auth collection the account is gone.',
	},
	'records.batch': {
		method: 'POST',
		path: '/batch',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create, update and delete records in many collections in one go. When one fails, nothing is changed. It also reaches accounts, their passwords and files, which are not checked here: a new password signs the account out. Collections of the server itself, such as _superusers, are refused. The settings of the server have to allow batch requests, see batch in settings.get. Unknown fields are ignored by the server.',
	},
	'files.download': {
		method: 'GET',
		path: '/files/{collection}/{recordId}/{filename}',
		query: ['thumb'],
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Download a file of a record, also from a protected field.',
	},
	'accounts.getSignInMethods': {
		method: 'GET',
		path: '/collections/{collection}/auth-methods',
		riskLevel: 'read',
		description:
			'Show how people can sign in to an auth collection: password, one-time code, second step and providers.',
	},
	'accounts.createToken': {
		method: 'POST',
		path: '/collections/{collection}/impersonate/{id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create a token that acts as an account. It can not be renewed, and works until it runs out or the password changes. For _superusers it opens the whole server.',
	},
	'accounts.sendPasswordReset': {
		method: 'POST',
		path: '/collections/{collection}/request-password-reset',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Email a link to choose a new password. The answer is the same when no account has the address, or one was sent in the last two minutes.',
	},
	'accounts.sendVerification': {
		method: 'POST',
		path: '/collections/{collection}/request-verification',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Email a link to confirm the address of an account. The answer is the same when no account has the address, or one was sent in the last two minutes.',
	},
	'accounts.sendCode': {
		method: 'POST',
		path: '/collections/{collection}/request-otp',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Email a one-time code to sign in with, where the collection allows codes. The answer has an id also when no account has the address.',
	},
	'collections.list': {
		method: 'GET',
		path: '/collections',
		query: ['page', 'perPage', 'sort', 'filter', 'fields', 'skipTotal'],
		own: true,
		riskLevel: 'read',
		description:
			'List the collections with their fields and access rules. A rule is null when only superusers may, empty when everyone may.',
	},
	'collections.create': {
		method: 'POST',
		path: '/collections',
		body: 'json',
		own: true,
		riskLevel: 'write',
		description:
			'Create a collection. Only superusers can read and change it until collections.update sets its access rules. Views have collections.createView.',
	},
	'collections.createView': {
		method: 'POST',
		path: '/collections',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Create a view, a collection that shows the result of a query. The query can read every table of the server, also password hashes and token keys, and the view then shows them to whoever may read it. Only superusers can read it until collections.update sets its access rules.',
	},
	'collections.get': {
		method: 'GET',
		path: '/collections/{collection}',
		query: ['fields'],
		own: true,
		riskLevel: 'read',
		description: 'Get a collection with its fields, indexes and access rules.',
	},
	'collections.update': {
		method: 'PATCH',
		path: '/collections/{collection}',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Change a collection. fields and indexes are complete lists: a field that is left out is deleted with everything stored in it. Read the collection first and send its fields back with their ids. Rules decide who can read and change the records. For a view: The query can read every table of the server, also password hashes and token keys, and the view then shows them to whoever may read it.',
	},
	'collections.delete': {
		method: 'DELETE',
		path: '/collections/{collection}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a collection with all its records and files.',
	},
	'collections.truncate': {
		method: 'DELETE',
		path: '/collections/{collection}/truncate',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete all records of a collection with their files. Records in other collections that need them go too, where cascade delete is on.',
	},
	'collections.import': {
		method: 'PUT',
		path: '/collections/import',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Create and change many collections at once, from definitions as collections.list gives them. With deleteMissing true, collections and fields that are not in the list are deleted with their data. It also sets the access rules, and an empty rule lets everyone in. The query of a view can read every table of the server, also password hashes and token keys, and the view then shows them to whoever may read it.',
	},
	'collections.getTemplates': {
		method: 'GET',
		path: '/collections/meta/scaffolds',
		own: true,
		riskLevel: 'read',
		description:
			'Get an empty base, auth and view collection with the fields and settings a new one starts with.',
	},
	'collections.listProviders': {
		method: 'GET',
		path: '/collections/meta/oauth2-providers',
		riskLevel: 'read',
		description:
			'List the sign-in providers an auth collection can use. Needs PocketBase 0.37.',
	},
	'settings.get': {
		method: 'GET',
		path: '/settings',
		query: ['fields'],
		own: true,
		riskLevel: 'read',
		description:
			'Get the settings of the server. The mail and S3 passwords are not shown.',
	},
	'settings.update': {
		method: 'PATCH',
		path: '/settings',
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Change settings of the server. Settings that are left out stay, but a list such as rateLimits.rules is replaced. Wrong mail or storage settings stop emails and files.',
	},
	'settings.testStorage': {
		method: 'POST',
		path: '/settings/test/s3',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Check the S3 settings by writing a small test file and deleting it.',
	},
	'settings.sendTestEmail': {
		method: 'POST',
		path: '/settings/test/email',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description: 'Send a test email with one of the templates.',
	},
	'backups.list': {
		method: 'GET',
		path: '/backups',
		query: ['fields'],
		riskLevel: 'read',
		description: 'List the backups on the server.',
	},
	'backups.create': {
		method: 'POST',
		path: '/backups',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Make a backup of all data and files. With S3 storage on, files are not in it. Changes wait until it is ready, which takes a while on a large server. The plugin waits 60 seconds and the server goes on, so look in backups.list before trying again.',
	},
	'backups.upload': {
		method: 'POST',
		path: '/backups/upload',
		body: 'multipart',
		files: ['file'],
		empty: true,
		riskLevel: 'write',
		description: 'Store a backup file on the server. Nothing is restored.',
	},
	'backups.delete': {
		method: 'DELETE',
		path: '/backups/{key}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a backup.',
	},
	'backups.restore': {
		method: 'POST',
		path: '/backups/{key}/restore',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Put a backup in place of all data and files, and restart the server. What changed after the backup is lost. Accounts, superusers, passwords and settings come from the backup too, so the token of this connection may stop working. Files in S3 storage are not in a backup. It does not work on Windows. The answer comes before the work is done, so check with server.getHealth and a read.',
	},
	'crons.list': {
		method: 'GET',
		path: '/crons',
		query: ['fields'],
		riskLevel: 'read',
		description: 'List the scheduled jobs. Needs PocketBase 0.24.',
	},
	'crons.run': {
		method: 'POST',
		path: '/crons/{id}',
		empty: true,
		names: ['id'],
		riskLevel: 'destructive',
		description:
			'Run a scheduled job now. The answer comes before it is done. Needs PocketBase 0.24.',
	},
	'logs.list': {
		method: 'GET',
		path: '/logs',
		query: ['page', 'perPage', 'sort', 'filter', 'fields', 'skipTotal'],
		own: true,
		riskLevel: 'read',
		description:
			'List what the server logged, requests included. Entries appear after a few seconds.',
	},
	'logs.clear': {
		method: 'DELETE',
		path: '/logs',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all log entries. Needs PocketBase 0.40.',
	},
	'logs.get': {
		method: 'GET',
		path: '/logs/{id}',
		query: ['fields'],
		own: true,
		riskLevel: 'read',
		description: 'Get one log entry.',
	},
	'logs.count': {
		method: 'GET',
		path: '/logs/stats',
		query: ['filter', 'fields'],
		riskLevel: 'read',
		description: 'Count log entries by hour.',
	},
	'sql.run': {
		method: 'POST',
		path: '/sql',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Run SQL on the database of the server. It can change or delete anything, also after a SELECT, and it reads tables with password hashes and token keys. Rows deleted this way skip hooks and cascades and leave their files behind. Rows are cut at 1000, values come back as text, and only the last statement gives rows. Use records.list for ordinary reads. Needs PocketBase 0.39.',
	},
	'server.getHealth': {
		method: 'GET',
		path: '/health',
		own: true,
		riskLevel: 'read',
		description:
			'Check that the server is up, and whether a backup or restore is running.',
	},
} as const satisfies Record<string, Route>;
