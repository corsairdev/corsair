import { z } from 'zod';
import { narrow } from '../filter';
import { objection, only } from '../language';
import { exact } from '../numbers';
import { fillsKeys, holdsKeys, inCloud } from '../targets';

/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const source = z.string().min(1).max(255);
const table = z.union([
	z.strictObject({
		schema: z.string().min(1).max(63),
		name: z.string().min(1).max(63),
	}),
	z.string().min(1).max(63),
]);
const columnName = z
	.string()
	.min(1)
	.max(63)
	.refine((name) => name !== '*', 'Name the columns one by one');
/** Names in GraphQL. */
const fieldName = z
	.string()
	.regex(/^[_A-Za-z]\w*$/, 'Use letters, numbers and _')
	.max(255);
const roleName = z
	.string()
	.min(1)
	.max(128)
	.refine((role) => role !== 'admin', 'admin may do everything already');
const filled = (value: object) => Object.keys(value).length > 0;
const LONG = 'Give whole numbers over 15 digits as text';
const where = z
	.record(z.string().min(1), z.json())
	.refine(
		narrow,
		'Every condition needs a test and a value, such as {"title":{"_ilike":"%summer%"}}. Hasura reads an empty one, null, and % alone, as everything',
	)
	.refine(exact, LONG);
const linked = <T extends z.ZodType>(columns: T) =>
	z.strictObject({
		name: columnName,
		columns: z.array(columns).min(1).max(200),
		where: where.optional(),
		limit: z.number().int().min(1).max(1000).optional(),
	});
const plain = z.string().min(1).max(63);
const column = z.union([plain, linked(z.union([plain, linked(plain)]))]);
/** What goes into a column or a variable. */
const value = z.json().refine(exact, LONG);
const session = z
	.record(
		z.string(),
		z
			.string()
			.regex(/^[\x20-\x7e]*$/, 'Use plain signs')
			.max(2000),
	)
	.refine(
		(values) =>
			Object.keys(values).every((name) =>
				/^x-hasura-(?!admin-secret$|role$)[\w-]+$/i.test(name),
			),
		'Names start with x-hasura-, and role is given on its own',
	);
const KEEPS =
	'This variable holds a key of Hasura or of its database, which should not leave the server';
const webhook = z
	.string()
	.max(2000)
	.regex(
		/^(https?:\/\/|\{\{\w+\}\})[^\s]*$/,
		'Give an address that starts with https://, http:// or a variable such as {{BACKEND}}',
	)
	.refine((address) => !fillsKeys(address), KEEPS)
	.refine(
		(address) => !inCloud(address),
		'Give the address of a service. This one cannot be read, or it belongs to the cloud the server runs in',
	);
const headers = z
	.array(
		z
			.strictObject({
				name: z
					.string()
					.regex(/^[\w-]+$/)
					.max(200),
				value: z
					.string()
					.regex(/^[\x20-\x7e]*$/)
					.max(4000)
					.refine((value) => !fillsKeys(value), KEEPS)
					.optional(),
				env: z
					.string()
					.regex(/^\w+$/)
					.max(200)
					.refine((name) => !holdsKeys(name), KEEPS)
					.optional()
					.describe('Name of an environment variable of Hasura'),
			})
			.refine(
				({ value, env }) => (value === undefined) !== (env === undefined),
				'Give value or env',
			),
	)
	.max(50);

export const hasuraEndpointInputSchemas = {
	'server.getInfo': z.strictObject({}),
	'metadata.listProblems': z.strictObject({}),
	'metadata.reload': z.strictObject({
		remoteSchemas: z
			.boolean()
			.optional()
			.describe('false leaves remote GraphQL services alone'),
	}),
	'metadata.dropProblems': z.strictObject({
		names: z
			.array(z.string().max(2000))
			.min(1)
			.max(1000)
			.describe(
				'The name of every problem metadata.listProblems showed. When it shows others now, nothing happens',
			),
	}),
	'sources.list': z.strictObject({}),
	'tables.list': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		tracked: z
			.boolean()
			.optional()
			.describe('true for tables Hasura offers, false for the others'),
		search: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('Only tables with this text in the name'),
	}),
	'tables.get': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
	}),
	'tables.track': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		tables: z.array(table).min(1).max(100).describe('The tables or views'),
	}),
	'tables.untrack': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		cascade: z
			.boolean()
			.optional()
			.describe(
				'true also removes what depends on it, such as relationships and permissions of other tables that use it. Left out, Hasura refuses when there is any',
			),
	}),
	'relationships.suggest': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
	}),
	'relationships.create': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		name: fieldName.describe('Name of the field, such as author or articles'),
		kind: z
			.enum(['object', 'array'])
			.describe('object for one row on the other side, array for many'),
		to: table.describe('The other table'),
		columns: z
			.record(columnName, columnName)
			.refine((map) => Object.keys(map).length > 0, 'Give at least one pair')
			.describe(
				'Which column belongs to which, such as {"author_id":"id"}: first the column of this table, then the one of the other table',
			),
	}),
	'relationships.rename': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		name: fieldName.describe('Name it has'),
		newName: fieldName.describe('New name'),
	}),
	'relationships.delete': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		name: fieldName.describe('Name of the relationship'),
		cascade: z
			.boolean()
			.optional()
			.describe(
				'true also removes what depends on it, such as relationships and permissions of other tables that use it. Left out, Hasura refuses when there is any',
			),
	}),
	'permissions.set': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		role: roleName.describe(
			'Name of the role. People who are not signed in have the role the server names for them, often anonymous',
		),
		action: z
			.enum(['select', 'insert', 'update', 'delete'])
			.describe('What the role may do'),
		rows: z
			.union([z.literal('all'), where])
			.describe(
				'Rows the role may use: all, or conditions such as {"author_id":{"_eq":"X-Hasura-User-Id"}}. For insert, what a new row has to be like',
			),
		columns: z
			.union([z.literal('all'), z.array(columnName).min(1).max(500)])
			.optional()
			.describe(
				'Columns the role may read or fill in. Needed for select, insert and update. all covers columns added later as well',
			),
		after: where
			.nullable()
			.optional()
			.describe(
				'For update: what a changed row has to be like. Left out or null, nothing is checked, so a role could move a row out of its own reach',
			),
		preset: z
			.record(columnName, value)
			.nullable()
			.optional()
			.describe(
				'For insert and update: values the role cannot choose, such as {"author_id":"X-Hasura-User-Id"}. null for none',
			),
		maxRows: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.nullable()
			.optional()
			.describe('For select: the most rows of one query. null for no limit'),
		aggregates: z
			.boolean()
			.optional()
			.describe('For select: true also allows counts and sums'),
		replace: z
			.boolean()
			.optional()
			.describe(
				'true puts this in place of the permission the role has. When that one has a preset, a check after changes or a limit, name it here as well, or null for none. When it has counts, give aggregates, or false for none',
			),
	}),
	'permissions.delete': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		role: roleName.describe(
			'Name of the role. People who are not signed in have the role the server names for them, often anonymous',
		),
		action: z
			.enum(['select', 'insert', 'update', 'delete'])
			.describe('What the role may do'),
	}),
	'functions.list': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
	}),
	'functions.track': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		function: table.describe(
			'The function, such as {"schema":"shop","name":"search_articles"}. Without a schema, public',
		),
		exposedAs: z
			.enum(['query', 'mutation'])
			.optional()
			.describe(
				'Left out, a function that changes data becomes a mutation and the others a query. query is refused for a function the database marks as VOLATILE',
			),
	}),
	'functions.untrack': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		function: table.describe(
			'The function, such as {"schema":"shop","name":"search_articles"}. Without a schema, public',
		),
	}),
	'remoteSchemas.list': z.strictObject({}),
	'remoteSchemas.add': z.strictObject({
		name: z.string().min(1).max(255).describe('Name'),
		url: webhook.describe(
			'Address of its GraphQL API. An environment variable of Hasura can stand in it, such as {{WEATHER}}/graphql',
		),
		headers: headers
			.optional()
			.describe(
				'Headers Hasura sends along. A secret is best kept in an environment variable of Hasura and named in env',
			),
		comment: z.string().min(1).max(1000).optional().describe('What it is for'),
		timeoutSeconds: z
			.number()
			.int()
			.min(1)
			.max(600)
			.optional()
			.describe('Seconds Hasura waits for an answer. Left out, 60'),
	}),
	'remoteSchemas.reload': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Name of the service, from remoteSchemas.list'),
	}),
	'remoteSchemas.delete': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Name of the service, from remoteSchemas.list'),
	}),
	'eventTriggers.list': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
	}),
	'eventTriggers.create': z
		.strictObject({
			source: source
				.optional()
				.describe(
					'Name of the database in Hasura, from sources.list. Left out, default',
				),
			name: z
				.string()
				.regex(/^[A-Za-z_][\w-]*$/, 'Use letters, numbers, _ and -')
				.max(42)
				.describe('Name'),
			table: table.describe(
				'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
			),
			webhook: webhook.describe(
				'Address Hasura calls. An environment variable of Hasura can stand in it, such as {{BACKEND}}/hook',
			),
			insert: z.boolean().optional().describe('true for new rows'),
			update: z
				.union([z.literal('all'), z.array(columnName).min(1).max(500)])
				.optional()
				.describe('For changed rows: all, or the columns whose change counts'),
			delete: z.boolean().optional().describe('true for deleted rows'),
			manual: z.boolean().optional().describe('true allows eventTriggers.run'),
			headers: headers
				.optional()
				.describe(
					'Headers Hasura sends along. A secret is best kept in an environment variable of Hasura and named in env',
				),
			retries: z
				.number()
				.int()
				.min(0)
				.max(20)
				.optional()
				.describe(
					'How often Hasura tries again when the address does not answer with success. Left out, 0',
				),
			timeoutSeconds: z
				.number()
				.int()
				.min(1)
				.max(600)
				.optional()
				.describe('Seconds Hasura waits for an answer. Left out, 60'),
		})
		.refine(
			(on) => on.insert || on.update || on.delete || on.manual,
			'Give insert, update, delete or manual',
		),
	'eventTriggers.delete': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Name of the event trigger, from eventTriggers.list'),
	}),
	'eventTriggers.listEvents': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Name of the event trigger, from eventTriggers.list'),
		status: z
			.enum(['pending', 'processed'])
			.optional()
			.describe(
				'pending waits, processed was delivered or given up. error in the answer tells which',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many records to skip'),
	}),
	'eventTriggers.getEvent': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		eventId: z
			.guid()
			.describe('Id of the event, from eventTriggers.listEvents'),
	}),
	'eventTriggers.redeliver': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		eventId: z
			.guid()
			.describe('Id of the event, from eventTriggers.listEvents'),
	}),
	'eventTriggers.run': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Name of the event trigger, from eventTriggers.list'),
		row: z.record(z.string().min(1), value).describe('The row to send'),
	}),
	'cronTriggers.list': z.strictObject({}),
	'cronTriggers.create': z.strictObject({
		name: z.string().min(1).max(255).describe('Name'),
		webhook: webhook.describe(
			'Address Hasura calls. An environment variable of Hasura can stand in it, such as {{BACKEND}}/hook',
		),
		schedule: z
			.string()
			.regex(/^\S+( \S+){4}$/, 'Give five parts, such as 0 3 * * *')
			.max(100)
			.describe(
				'Minute, hour, day, month and weekday in UTC, such as 0 3 * * 1 for Mondays at 3',
			),
		payload: value.optional().describe('Values to send along'),
		headers: headers
			.optional()
			.describe(
				'Headers Hasura sends along. A secret is best kept in an environment variable of Hasura and named in env',
			),
		comment: z.string().min(1).max(1000).optional().describe('What it is for'),
		retries: z
			.number()
			.int()
			.min(0)
			.max(20)
			.optional()
			.describe(
				'How often Hasura tries again when the address does not answer with success. Left out, 0',
			),
		timeoutSeconds: z
			.number()
			.int()
			.min(1)
			.max(600)
			.optional()
			.describe('Seconds Hasura waits for an answer. Left out, 60'),
	}),
	'cronTriggers.delete': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('Name of the cron trigger, from cronTriggers.list'),
	}),
	'scheduledEvents.list': z
		.strictObject({
			type: z
				.enum(['one_off', 'cron'])
				.describe(
					'one_off for single calls, cron for the calls of a cron trigger',
				),
			trigger: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('For cron: name of the cron trigger'),
			status: z
				.array(z.enum(['scheduled', 'locked', 'delivered', 'error', 'dead']))
				.min(1)
				.optional()
				.describe('Only these. dead was too late to send'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(200)
				.optional()
				.describe('Records on one page. Left out, 50'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(1000000)
				.optional()
				.describe('How many records to skip'),
		})
		.refine(
			({ type, trigger }) => (type === 'cron') === (trigger !== undefined),
			'Give trigger for cron, and only there',
		),
	'scheduledEvents.create': z.strictObject({
		webhook: webhook.describe(
			'Address Hasura calls. An environment variable of Hasura can stand in it, such as {{BACKEND}}/hook',
		),
		at: z.iso
			.datetime({ offset: true })
			.describe(
				'When, with time zone, such as 2030-01-31T09:00:00Z. Up to 10 seconds later is normal',
			),
		payload: value.optional().describe('Values to send along'),
		headers: headers
			.optional()
			.describe(
				'Headers Hasura sends along. A secret is best kept in an environment variable of Hasura and named in env',
			),
		comment: z.string().min(1).max(1000).optional().describe('What it is for'),
		retries: z
			.number()
			.int()
			.min(0)
			.max(20)
			.optional()
			.describe(
				'How often Hasura tries again when the address does not answer with success. Left out, 0',
			),
		timeoutSeconds: z
			.number()
			.int()
			.min(1)
			.max(600)
			.optional()
			.describe('Seconds Hasura waits for an answer. Left out, 60'),
	}),
	'scheduledEvents.delete': z
		.strictObject({
			type: z
				.enum(['one_off', 'cron'])
				.describe(
					'one_off for single calls, cron for the calls of a cron trigger',
				),
			trigger: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('For cron: name of the cron trigger'),
			eventId: z.guid().describe('Id of the call, from scheduledEvents.list'),
		})
		.refine(
			({ type, trigger }) => (type === 'cron') === (trigger !== undefined),
			'Give trigger for cron, and only there',
		),
	'scheduledEvents.listAttempts': z
		.strictObject({
			type: z
				.enum(['one_off', 'cron'])
				.describe(
					'one_off for single calls, cron for the calls of a cron trigger',
				),
			eventId: z
				.guid()
				.optional()
				.describe('Only attempts for this call, from scheduledEvents.list'),
			trigger: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('For cron: only attempts for this cron trigger'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(200)
				.optional()
				.describe('Records on one page. Left out, 50'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(1000000)
				.optional()
				.describe('How many records to skip'),
		})
		.refine(
			({ type, trigger, eventId }) =>
				type === 'cron'
					? (trigger === undefined) !== (eventId === undefined)
					: trigger === undefined,
			'For cron give trigger or eventId, for one_off no trigger',
		),
	'actions.list': z.strictObject({}),
	'restEndpoints.list': z.strictObject({}),
	'rows.list': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		columns: z
			.array(column)
			.min(1)
			.max(200)
			.optional()
			.describe(
				'Columns, and linked rows as {"name":"author","columns":["name"]}. Left out, every column',
			),
		where: where
			.optional()
			.describe(
				'Conditions, such as {"status":{"_eq":"draft"}}. Tests: _eq, _neq, _gt, _gte, _lt, _lte, _in, _nin, _is_null, _like, _ilike, _regex, _contains and more. _and and _or take lists, _not takes conditions. A linked table is reached by its relationship, such as {"author":{"name":{"_eq":"Kim"}}}',
			),
		orderBy: z
			.array(
				z
					.object({
						column: z
							.string()
							.regex(/^[^.]+(\.[^.]+)*$/)
							.max(255),
						type: z.enum(['asc', 'desc']).optional(),
						nulls: z.enum(['first', 'last']).optional(),
					})
					.strict(),
			)
			.min(1)
			.max(10)
			.optional()
			.describe('Order, such as [{"column":"created_at","type":"desc"}]'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records on one page. Left out, 50'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many records to skip'),
	}),
	'rows.count': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		where: where
			.optional()
			.describe(
				'Conditions, such as {"status":{"_eq":"draft"}}. Tests: _eq, _neq, _gt, _gte, _lt, _lte, _in, _nin, _is_null, _like, _ilike, _regex, _contains and more. _and and _or take lists, _not takes conditions. A linked table is reached by its relationship, such as {"author":{"name":{"_eq":"Kim"}}}',
			),
		distinct: z
			.array(columnName)
			.min(1)
			.max(10)
			.optional()
			.describe('Count different values of these columns'),
	}),
	'rows.insert': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		rows: z
			.array(z.record(columnName, value))
			.min(1)
			.max(1000)
			.describe(
				'Values by column, such as {"title":"Opening hours"}. A whole number over 15 digits goes in as text',
			),
		returning: z
			.array(columnName)
			.min(1)
			.max(200)
			.optional()
			.describe('Columns to give back. Left out, every column'),
	}),
	'rows.upsert': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		rows: z
			.array(z.record(columnName, value))
			.min(1)
			.max(1000)
			.describe(
				'Values by column, such as {"title":"Opening hours"}. A whole number over 15 digits goes in as text',
			),
		match: z
			.array(columnName)
			.min(1)
			.max(20)
			.describe(
				'Columns that tell whether a row is there already. They need a unique constraint together',
			),
		returning: z
			.array(columnName)
			.min(1)
			.max(200)
			.optional()
			.describe('Columns to give back. Left out, every column'),
	}),
	'rows.update': z
		.strictObject({
			source: source
				.optional()
				.describe(
					'Name of the database in Hasura, from sources.list. Left out, default',
				),
			table: table.describe(
				'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
			),
			where: where.describe(
				'Conditions, such as {"status":{"_eq":"draft"}}. Tests: _eq, _neq, _gt, _gte, _lt, _lte, _in, _nin, _is_null, _like, _ilike, _regex, _contains and more. _and and _or take lists, _not takes conditions. A linked table is reached by its relationship, such as {"author":{"name":{"_eq":"Kim"}}}',
			),
			max: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.describe(
					'The most rows this may touch, up to 1000. When more match, nothing happens',
				),
			set: z
				.record(columnName, value)
				.refine(filled, 'Give at least one column')
				.optional()
				.describe(
					'Values by column, such as {"title":"Opening hours"}. A whole number over 15 digits goes in as text',
				),
			increase: z
				.record(columnName, z.number().refine(exact, 'Use a smaller number'))
				.refine(filled, 'Give at least one column')
				.optional()
				.describe('Numbers to add to columns, such as {"views":1}'),
			returning: z
				.array(columnName)
				.min(1)
				.max(200)
				.optional()
				.describe('Columns to give back. Left out, only the number of rows'),
		})
		.refine(
			({ set, increase }) => set !== undefined || increase !== undefined,
			'Give set or increase',
		),
	'rows.delete': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		table: table.describe(
			'The table or view, such as {"schema":"shop","name":"article"}. Without a schema, public',
		),
		where: where.describe(
			'Conditions, such as {"status":{"_eq":"draft"}}. Tests: _eq, _neq, _gt, _gte, _lt, _lte, _in, _nin, _is_null, _like, _ilike, _regex, _contains and more. _and and _or take lists, _not takes conditions. A linked table is reached by its relationship, such as {"author":{"name":{"_eq":"Kim"}}}',
		),
		max: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe(
				'The most rows this may touch, up to 1000. When more match, nothing happens',
			),
		returning: z
			.array(columnName)
			.min(1)
			.max(200)
			.optional()
			.describe('Columns to give back. Left out, only the number of rows'),
	}),
	'sql.query': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		sql: z
			.string()
			.min(1)
			.max(100000)
			.refine((sql) => !objection(sql), {
				error: ({ input }) => objection(String(input)),
			})
			.describe('One statement that starts with SELECT, WITH, VALUES or TABLE'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.optional()
			.describe('The most rows. Left out, 200'),
	}),
	'sql.run': z.strictObject({
		source: source
			.optional()
			.describe(
				'Name of the database in Hasura, from sources.list. Left out, default',
			),
		sql: z
			.string()
			.min(1)
			.max(1000000)
			.describe('One or more statements. They run in one transaction'),
		cascade: z
			.boolean()
			.optional()
			.describe(
				'true also removes what depends in Hasura on a dropped or changed column or table, such as permissions. Left out, Hasura refuses when there is any',
			),
	}),
	'graphql.query': z.strictObject({
		query: z
			.string()
			.min(1)
			.max(100000)
			.refine(
				(document) => only(document, 'query'),
				'Give a GraphQL query. Mutations go to graphql.mutate',
			)
			.describe(
				'GraphQL query, such as { article(limit: 5) { id title } }. graphql.listFields shows what there is',
			),
		variables: z
			.record(z.string(), value)
			.optional()
			.describe('Values of the variables in it'),
		operationName: z
			.string()
			.regex(/^[_A-Za-z]\w*$/)
			.max(255)
			.optional()
			.describe('Which operation to run, where the document holds several'),
		role: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Act as this role, to see what its people see. Left out, as administrator',
			),
		session: session
			.optional()
			.describe(
				'Session values the role needs, such as {"x-hasura-user-id":"5"}',
			),
	}),
	'graphql.mutate': z.strictObject({
		mutation: z
			.string()
			.min(1)
			.max(100000)
			.refine(
				(document) => only(document, 'mutation'),
				'Give a GraphQL mutation',
			)
			.describe('GraphQL mutation. graphql.listFields shows what there is'),
		variables: z
			.record(z.string(), value)
			.optional()
			.describe('Values of the variables in it'),
		operationName: z
			.string()
			.regex(/^[_A-Za-z]\w*$/)
			.max(255)
			.optional()
			.describe('Which operation to run, where the document holds several'),
		role: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Act as this role, to see what its people see. Left out, as administrator',
			),
		session: session
			.optional()
			.describe(
				'Session values the role needs, such as {"x-hasura-user-id":"5"}',
			),
	}),
	'graphql.listFields': z.strictObject({
		kind: z
			.enum(['query', 'mutation', 'subscription'])
			.describe('Kind of operation'),
		search: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('Only fields with this text in the name'),
		role: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Act as this role, to see what its people see. Left out, as administrator',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Fields on one page. Left out, 50'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(1000000)
			.optional()
			.describe('How many fields to skip'),
	}),
	'graphql.getType': z.strictObject({
		name: fieldName.describe(
			'Name of the type, such as article or article_bool_exp',
		),
		role: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Act as this role, to see what its people see. Left out, as administrator',
			),
	}),
	'graphql.explain': z.strictObject({
		query: z
			.string()
			.min(1)
			.max(100000)
			.refine(
				(document) => only(document, 'query'),
				'Give a GraphQL query. Mutations go to graphql.mutate',
			)
			.describe(
				'GraphQL query, such as { article(limit: 5) { id title } }. graphql.listFields shows what there is',
			),
		variables: z
			.record(z.string(), value)
			.optional()
			.describe('Values of the variables in it'),
		operationName: z
			.string()
			.regex(/^[_A-Za-z]\w*$/)
			.max(255)
			.optional()
			.describe('Which operation to run, where the document holds several'),
		role: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Act as this role, to see what its people see. Left out, as administrator',
			),
		session: session
			.optional()
			.describe(
				'Session values the role needs, such as {"x-hasura-user-id":"5"}',
			),
	}),
};

export const hasuraEndpointOutputSchemas = {
	'server.getInfo': z.looseObject({
		version: z.string(),
		consistent: z.boolean(),
		problems: z.number(),
	}),
	'metadata.listProblems': z.looseObject({
		consistent: z.boolean(),
		problems: z.array(
			z.looseObject({
				type: text.nullish(),
				name: text.nullish(),
				reason: text.nullish(),
			}),
		),
	}),
	'metadata.reload': z.looseObject({ consistent: z.boolean() }),
	'metadata.dropProblems': z.looseObject({
		removed: z.array(
			z.looseObject({
				type: text.nullish(),
				name: text.nullish(),
				reason: text.nullish(),
			}),
		),
	}),
	'sources.list': z.looseObject({
		sources: z.array(
			z.looseObject({
				name: z.string(),
				kind: z.string(),
				tables: z.number(),
				functions: z.number(),
			}),
		),
	}),
	'tables.list': z.looseObject({
		tables: z.array(
			z.looseObject({
				schema: z.string(),
				name: z.string(),
				tracked: z.boolean(),
			}),
		),
	}),
	'tables.get': z.looseObject({
		schema: z.string(),
		name: z.string(),
		tracked: z.boolean(),
		columns: z.array(
			z.looseObject({
				name: z.string(),
				type: text.nullish(),
				nullable: flag.nullish(),
			}),
		),
		primary_key: z.array(z.string()),
		foreign_keys: z.array(
			z.looseObject({
				columns: z.record(z.string(), z.string()),
				to: z.looseObject({ schema: z.string(), name: z.string() }),
			}),
		),
		relationships: z.array(
			z.looseObject({ name: z.string(), kind: z.string() }),
		),
		permissions: z.array(
			z.looseObject({ role: z.string(), action: z.string() }),
		),
		event_triggers: z.array(z.string()),
	}),
	'tables.track': z.looseObject({ done: z.literal(true) }),
	'tables.untrack': z.looseObject({ deleted: z.literal(true) }),
	'relationships.suggest': z.looseObject({
		relationships: z.array(
			z.looseObject({
				kind: z.string(),
				table: z.looseObject({ schema: z.string(), name: z.string() }),
				to: z.looseObject({ schema: z.string(), name: z.string() }),
				columns: z.record(z.string(), z.string()),
			}),
		),
	}),
	'relationships.create': z.looseObject({ done: z.literal(true) }),
	'relationships.rename': z.looseObject({ done: z.literal(true) }),
	'relationships.delete': z.looseObject({ deleted: z.literal(true) }),
	'permissions.set': z.looseObject({ done: z.literal(true) }),
	'permissions.delete': z.looseObject({ deleted: z.literal(true) }),
	'functions.list': z.looseObject({
		functions: z.array(
			z.looseObject({
				schema: z.string(),
				name: z.string(),
				exposed_as: text.nullish(),
			}),
		),
	}),
	'functions.track': z.looseObject({ done: z.literal(true) }),
	'functions.untrack': z.looseObject({ deleted: z.literal(true) }),
	'remoteSchemas.list': z.looseObject({
		remoteSchemas: z.array(
			z.looseObject({
				name: z.string(),
				url: text.nullish(),
				comment: text.nullish(),
			}),
		),
	}),
	'remoteSchemas.add': z.looseObject({ done: z.literal(true) }),
	'remoteSchemas.reload': z.looseObject({ done: z.literal(true) }),
	'remoteSchemas.delete': z.looseObject({ deleted: z.literal(true) }),
	'eventTriggers.list': z.looseObject({
		eventTriggers: z.array(
			z.looseObject({
				name: z.string(),
				table: z.looseObject({ schema: z.string(), name: z.string() }),
				webhook: text.nullish(),
				on: z.array(z.string()),
			}),
		),
	}),
	'eventTriggers.create': z.looseObject({ done: z.literal(true) }),
	'eventTriggers.delete': z.looseObject({ deleted: z.literal(true) }),
	'eventTriggers.listEvents': z.looseObject({
		events: z.array(
			z.looseObject({
				id: z.string(),
				created_at: text.nullish(),
				delivered: flag.nullish(),
				error: flag.nullish(),
				tries: count.nullish(),
				next_retry_at: text.nullish(),
				operation: text.nullish(),
				data: open.nullish(),
			}),
		),
	}),
	'eventTriggers.getEvent': z.looseObject({
		event: z.looseObject({
			id: z.string(),
			created_at: text.nullish(),
			delivered: flag.nullish(),
			error: flag.nullish(),
			tries: count.nullish(),
			next_retry_at: text.nullish(),
			operation: text.nullish(),
			data: open.nullish(),
		}),
		attempts: z.array(
			z.looseObject({
				id: text.nullish(),
				status: count.nullish(),
				created_at: text.nullish(),
				response: text.nullish(),
				response_length: count.nullish(),
			}),
		),
		more: z.boolean().optional(),
	}),
	'eventTriggers.redeliver': z.looseObject({ queued: z.literal(true) }),
	'eventTriggers.run': z.looseObject({ event_id: z.string() }),
	'cronTriggers.list': z.looseObject({
		cronTriggers: z.array(
			z.looseObject({
				name: z.string(),
				schedule: text.nullish(),
				webhook: text.nullish(),
				payload: open.nullish(),
				comment: text.nullish(),
			}),
		),
	}),
	'cronTriggers.create': z.looseObject({ done: z.literal(true) }),
	'cronTriggers.delete': z.looseObject({ deleted: z.literal(true) }),
	'scheduledEvents.list': z.looseObject({
		events: z.array(
			z.looseObject({
				id: z.string(),
				scheduled_time: text.nullish(),
				status: text.nullish(),
				tries: count.nullish(),
				created_at: text.nullish(),
				webhook: text.nullish(),
				payload: open.nullish(),
				comment: text.nullish(),
				trigger_name: text.nullish(),
			}),
		),
		total: count.nullish(),
	}),
	'scheduledEvents.create': z.looseObject({ event_id: z.string() }),
	'scheduledEvents.delete': z.looseObject({ deleted: z.literal(true) }),
	'scheduledEvents.listAttempts': z.looseObject({
		attempts: z.array(
			z.looseObject({
				id: text.nullish(),
				event_id: text.nullish(),
				status: count.nullish(),
				created_at: text.nullish(),
				response: text.nullish(),
				response_length: count.nullish(),
			}),
		),
	}),
	'actions.list': z.looseObject({
		actions: z.array(
			z.looseObject({
				name: z.string(),
				type: text.nullish(),
				handler: text.nullish(),
				roles: z.array(z.string()),
			}),
		),
	}),
	'restEndpoints.list': z.looseObject({
		endpoints: z.array(
			z.looseObject({
				name: z.string(),
				url: text.nullish(),
				methods: z.array(z.string()).nullish(),
				query: text.nullish(),
			}),
		),
	}),
	'rows.list': z.looseObject({ rows: z.array(z.looseObject({})) }),
	'rows.count': z.looseObject({ count: z.number() }),
	'rows.insert': z.looseObject({
		affected: z.number(),
		rows: z.array(z.looseObject({})).nullish(),
	}),
	'rows.upsert': z.looseObject({
		affected: z.number(),
		rows: z.array(z.looseObject({})).nullish(),
	}),
	'rows.update': z.looseObject({
		affected: z.number(),
		rows: z.array(z.looseObject({})).nullish(),
	}),
	'rows.delete': z.looseObject({
		affected: z.number(),
		rows: z.array(z.looseObject({})).nullish(),
	}),
	'sql.query': z.looseObject({
		rows: z.array(z.looseObject({})),
		more: z.boolean(),
	}),
	'sql.run': z.looseObject({
		columns: z.array(z.string()),
		rows: z.array(z.array(open)),
	}),
	'graphql.query': z.looseObject({ data: z.looseObject({}) }),
	'graphql.mutate': z.looseObject({ data: z.looseObject({}) }),
	'graphql.listFields': z.looseObject({
		fields: z.array(
			z.looseObject({
				name: z.string(),
				type: text.nullish(),
				description: text.nullish(),
				arguments: z.record(z.string(), z.string()).nullish(),
			}),
		),
		total: z.number(),
	}),
	'graphql.getType': z.looseObject({
		name: z.string(),
		kind: z.string(),
		fields: z
			.array(
				z.looseObject({
					name: z.string(),
					type: text.nullish(),
					description: text.nullish(),
					arguments: z.record(z.string(), z.string()).nullish(),
				}),
			)
			.nullish(),
		values: z.array(z.string()).nullish(),
	}),
	'graphql.explain': z.looseObject({
		plans: z.array(
			z.looseObject({
				field: text.nullish(),
				sql: text.nullish(),
				plan: z.array(z.string()).nullish(),
			}),
		),
	}),
};
