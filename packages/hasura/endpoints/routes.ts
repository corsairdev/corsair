import type { Route } from '../transport';

// https://hasura.io/docs/2.0/api-reference/overview/
export const routes = {
	'server.getInfo': {
		method: 'GET',
		path: '/v1alpha1/config',
		riskLevel: 'read',
		description:
			'Shows the version of Hasura and how it is set up: whether roles, sign-in and an allow list are in use, and whether everything set up in it works.',
	},
	'metadata.listProblems': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists what is set up in Hasura but does not work, such as a table that is gone or a service that does not answer, with the reason.',
	},
	'metadata.reload': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Has Hasura look at its databases and remote services again, so that tables and columns changed elsewhere show up. The setup itself stays.',
	},
	'metadata.dropProblems': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes everything metadata.listProblems shows from the setup of Hasura for good, such as the permissions of a table that is gone. When a whole database or GraphQL service is among them, nothing happens, because it may only be out of reach for now. Tables and rows stay. removed is what was there right before.',
	},
	'sources.list': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists the databases connected to Hasura with their kind and how many tables and functions they offer. Addresses and passwords are left out.',
	},
	'tables.list': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists the tables and views of a Postgres database. tracked says whether Hasura offers a table in its APIs.',
	},
	'tables.get': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Shows a table: columns with type, primary key, foreign keys, relationships, and which role may do what with which rows.',
	},
	'tables.track': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Offers up to 100 tables or views in the APIs of Hasura, all or none. Only administrators can use them until permissions.set.',
	},
	'tables.untrack': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes a table out of the APIs of Hasura, with its permissions, relationships and event triggers, for good. Apps that use it break. The table and its rows stay in the database.',
	},
	'relationships.suggest': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists the links between offered tables that follow from foreign keys and have no relationship yet.',
	},
	'relationships.create': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Links two offered tables, so that the rows of the other table can be read inside a row of this one. What a role sees there is up to its permissions on the other table.',
	},
	'relationships.rename': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description: 'Renames a relationship. Queries that use the old name break.',
	},
	'relationships.delete': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a relationship. Queries that use it break. The rows and foreign keys stay.',
	},
	'permissions.set': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Decides what a role may do with which rows and columns of a table. It holds at once for everybody with this role. One that is there is only replaced with replace.',
	},
	'permissions.delete': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes away what a role may do with a table. It holds at once for everybody with this role.',
	},
	'functions.list': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description: 'Lists the database functions Hasura offers in its APIs.',
	},
	'functions.track': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Offers a database function in the APIs of Hasura. By default every role that may read its result table can call it at once.',
	},
	'functions.untrack': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes a database function out of the APIs of Hasura. Apps that call it break. The function stays in the database.',
	},
	'remoteSchemas.list': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists the GraphQL services joined to this Hasura. Header values and the paths of addresses are left out, because they can hold keys.',
	},
	'remoteSchemas.add': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Joins another GraphQL service to this Hasura. By default every role can use all of it at once.',
	},
	'remoteSchemas.reload': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'write',
		description:
			'Has Hasura read a joined GraphQL service again, so that its new fields show up. metadata.listProblems shows whether it works.',
	},
	'remoteSchemas.delete': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes a GraphQL service out of this Hasura, with its permissions. Apps that use it break. The service itself stays.',
	},
	'eventTriggers.list': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists the event triggers: which change in which table calls which service. Header values and the paths of addresses are left out, because they can hold keys.',
	},
	'eventTriggers.create': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Has Hasura send every new, changed or deleted row of a table to an address, from now on. Only for Postgres databases.',
	},
	'eventTriggers.delete': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an event trigger. Changes no longer call its address, and what waits is not sent.',
	},
	'eventTriggers.listEvents': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists what an event trigger sent or still has to send, newest first, with the rows in it.',
	},
	'eventTriggers.getEvent': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Shows one event and every attempt to deliver it, with what the service answered. An answer can repeat a key, so it is there only when the call sent no header of its own and no key in its address. Otherwise response_length tells how long it was. more tells that 1,000 were read and there can be others.',
	},
	'eventTriggers.redeliver': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Sends an event to its address once more. The service may do its work a second time.',
	},
	'eventTriggers.run': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Calls the address of an event trigger with values you give, as if a row had come in. Only for one that was made with manual.',
	},
	'cronTriggers.list': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists the cron triggers: which address is called when. Header values and the paths of addresses are left out, because they can hold keys.',
	},
	'cronTriggers.create': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		description:
			'Has Hasura call an address again and again on a schedule, from now on.',
	},
	'cronTriggers.delete': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a cron trigger and the calls it still had ahead.',
	},
	'scheduledEvents.list': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists single calls that are planned or done, or the calls of a cron trigger.',
	},
	'scheduledEvents.create': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description: 'Has Hasura call an address once at a set time.',
	},
	'scheduledEvents.delete': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a planned call, one_off or of a cron trigger, so that it does not happen. One that is due at this moment can still go out.',
	},
	'scheduledEvents.listAttempts': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists the attempts to make planned calls, newest first, with what the service answered. An answer can repeat a key, so it is there only when the call sent no header of its own and no key in its address. Otherwise response_length tells how long it was.',
	},
	'actions.list': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists the actions: GraphQL fields that call a service. With arguments, result type and the roles that may use them. Header values and the paths of addresses are left out.',
	},
	'restEndpoints.list': {
		method: 'POST',
		path: '/v1/metadata',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists the REST addresses made from saved GraphQL queries, with the query behind each.',
	},
	'rows.list': {
		method: 'POST',
		path: '/v2/query',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists rows of an offered table of a Postgres database, with linked rows where asked for.',
	},
	'rows.count': {
		method: 'POST',
		path: '/v2/query',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description: 'Counts the rows of an offered table of a Postgres database.',
	},
	'rows.insert': {
		method: 'POST',
		path: '/v2/query',
		body: 'json',
		whole: true,
		riskLevel: 'write',
		description:
			'Adds up to 1000 rows to an offered table of a Postgres database, all or none. A row that breaks a unique value is refused. Triggers of the database and event triggers of Hasura run on it, and can call other services.',
	},
	'rows.upsert': {
		method: 'POST',
		path: '/v2/query',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Adds rows, and where one with the same unique value is there, writes the given columns over it. All or none. Triggers of the database and event triggers of Hasura run on it, and can call other services.',
	},
	'rows.update': {
		method: 'POST',
		path: '/v2/query',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Changes every row that matches, all or none. When more than max match, nothing happens. The table needs a primary key. Triggers of the database and event triggers of Hasura run on it, and can call other services.',
	},
	'rows.delete': {
		method: 'POST',
		path: '/v2/query',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes every row that matches, all or none, for good. When more than max match, nothing happens. The table needs a primary key. Rows of other tables that need them are deleted too where the database is set up so. Triggers of the database and event triggers of Hasura run on it, and can call other services.',
	},
	'sql.query': {
		method: 'POST',
		path: '/v2/query',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Runs one SQL SELECT on a Postgres database and gives the rows. It runs as the database user of Hasura and sees all tables, in a transaction in which Postgres refuses changes. It counts as a change that wants approval all the same, because no check of SQL is complete: functions and operators the database marks as volatile are refused, but one behind a view, a cast or a rule for rows runs with it. rows.list, rows.count and graphql.query read without approval. Give columns of the same name different ones with AS.',
	},
	'sql.run': {
		method: 'POST',
		path: '/v2/query',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs any SQL on a database, with the rights of the database user of Hasura. It can change or delete everything in it and do what else this user may on the server, and there is no undo. For reading, use sql.query.',
	},
	'graphql.query': {
		method: 'POST',
		path: '/v1/graphql',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Runs a GraphQL query over everything Hasura offers: every kind of database, remote services and actions. As a role, it shows what people with that role get. Actions, functions and other services that the setup offers as queries do what they were made for, which can be more than reading.',
	},
	'graphql.mutate': {
		method: 'POST',
		path: '/v1/graphql',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Runs a GraphQL mutation. It can change or delete any number of rows, call remote services and start actions. rows.update and rows.delete stop at a number of rows.',
	},
	'graphql.listFields': {
		method: 'POST',
		path: '/v1/graphql',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Lists what can be asked for in GraphQL, with arguments and types. As a role, only what that role may use.',
	},
	'graphql.getType': {
		method: 'POST',
		path: '/v1/graphql',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Shows a GraphQL type: its fields, the input it takes or the values it allows.',
	},
	'graphql.explain': {
		method: 'POST',
		path: '/v1/graphql/explain',
		body: 'json',
		whole: true,
		riskLevel: 'read',
		description:
			'Shows the SQL a GraphQL query becomes and how the database plans to run it, without running it. Useful for a slow query.',
	},
} as const satisfies Record<string, Route>;
