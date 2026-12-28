import { routes } from './endpoints/routes';
import { names, single } from './language';
import { exactly } from './numbers';
import type { Problem, Raw, Route, Target } from './transport';
import { partly, refusal, run } from './transport';

/** Accepts the address as people copy it, and returns it without a trailing slash, the console or an API path. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw refusal('connection', 400, 'Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw refusal('connection', 400, 'Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/(console|v1|v1alpha1|v1beta1|v2)(\/.*)?$/, '')
			.replace(/\/+$/, '')
	);
}

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;

const CODES: Record<string, string> = {
	'access-denied': 'the credentials were not accepted. Check the admin secret',
	'already-exists': 'there is one with this name already',
	'already-tracked': 'Hasura offers this already',
	'already-untracked': 'Hasura does not offer this',
	conflict:
		'somebody changed the setup of Hasura just now, so nothing changed here. Look at it again',
	'constraint-error':
		'no unique constraint covers exactly the columns of match',
	'constraint-violation':
		'a value breaks a rule of the database, such as one that has to be unique or a link to a row that is not there',
	'data-exception': 'a value does not fit its column',
	'dependency-error':
		'other parts of the setup depend on this. cascade removes them as well',
	'invalid-configuration': 'Hasura could not use this setup',
	'metadata-warnings':
		'Hasura could not take all of them, so nothing changed. Check that they exist and are not offered already',
	'not-supported': 'Hasura does not support this here',
	'parse-failed': 'a value was not understood',
	'permission-denied': 'there is no such column or permission',
	'permission-error': 'the role may not do this, or a value breaks its rules',
	'postgres-error': 'the database refused this',
	'remote-schema-error':
		'the GraphQL service did not answer as one, or its fields clash with others',
	'remote-schema-conflicts': 'its fields clash with others in this Hasura',
	'validation-failed':
		'the request does not fit what Hasura offers. See graphql.listFields and graphql.getType',
};
/** Where one code stands for many things, the message tells which. */
const SAYS: [RegExp, string][] = [
	[/already tracked/, CODES['already-tracked']!],
	[/^Uniqueness violation/, 'another row has this value already'],
	[
		/^Foreign key violation/,
		'it points to a row that does not exist, or other rows still need this one',
	],
	[/^Not-NULL violation/, 'a column that needs a value has none'],
	[/^Check constraint violation/, 'a value breaks a check of the table'],
	[
		/no such column exists|has no field named/,
		'there is no such column. See tables.get',
	],
	[
		/is not tracked/,
		'Hasura does not offer this table. See tables.list and tables.track',
	],
	[/no such function exists/, 'there is no such function in the database'],
	[
		/newly found inconsistent metadata/,
		'other parts of the setup would stop working, such as a saved query, so nothing changed',
	],
];
/** What Postgres says no with. */
const STATES: Record<string, string> = {
	'0A000': 'Postgres does not support this here',
	'22001': 'a value is too long for its column',
	'22003': 'a number is too large for its column',
	'22012': 'it divides by zero',
	'22P02': 'a value does not fit its column',
	'23502': 'a column that needs a value has none',
	'23503':
		'it points to a row that does not exist, or other rows still need this one',
	'23505': 'another row has this value already',
	'23514': 'a value breaks a check of the table',
	'25006': 'Postgres refuses changes here. sql.run can make them',
	'2BP01': 'other parts of the database need this. The SQL can say CASCADE',
	'3F000': 'there is no such schema',
	'42501': 'the database user of Hasura may not do this',
	'42601': 'the SQL has a mistake in it',
	'42701': 'there is one with this name already',
	'42702': 'a column name fits several tables, so put the table in front',
	'42703': 'there is no such column',
	'42710': 'there is one with this name already',
	'42803': 'a column has to be in GROUP BY or in a function such as max',
	'42804': 'the types do not fit together',
	'42883': 'there is no such function for these types',
	'42P01': 'there is no such table',
	'42P07': 'there is one with this name already',
	'42P10': 'no unique constraint covers exactly these columns',
	'57014': 'the database stopped it because it took too long',
};

/** Nothing has this name or id. Says where the right one can be found. */
function missing(id: string) {
	const group = id.slice(0, id.indexOf('.'));
	if (/getEvent|redeliver/.test(id))
		return 'there is no such event. See eventTriggers.listEvents';
	return [
		'functions',
		'remoteSchemas',
		'eventTriggers',
		'cronTriggers',
		'scheduledEvents',
	].includes(group)
		? `there is none with this name or id. See ${group}.list`
		: 'there is no such table, column or relationship, or Hasura does not offer the table. See tables.list and tables.get';
}

// The body of a failed reply can be anything.
function problem(_: number, body: Raw, id: string): Problem {
	const { errors } = Object(body);
	const first = Object(Array.isArray(errors) ? errors[0] : body);
	const { code, internal, path } = Object(first.extensions ?? first);
	const { status_code: state, message } = Object(Object(internal).error);
	const said = [
		first.message,
		first.error,
		message,
		...list(internal).map((one) => Object(one).message),
	].filter((text) => typeof text === 'string');
	return {
		code,
		// GraphQL answers a wrong secret with a good status. A joined service can say the same of itself, but then the path is another.
		status:
			code === 'access-denied' &&
			path === '$' &&
			/x-hasura-admin-secret/.test(String(first.message))
				? 401
				: undefined,
		text:
			STATES[String(state)] ??
			SAYS.find(([says]) => said.some((text) => says.test(text)))?.[1] ??
			(code === 'not-exists'
				? missing(id)
				: code === 'not-supported' && id === 'eventTriggers.run'
					? 'this trigger was not made with manual'
					: CODES[String(code)]),
		// Names the server puts in quotes, such as an unknown column.
		fields: said
			.flatMap((text) => [
				...text.matchAll(
					/(?:column|field|relation|table|constraint|function|key|variable|type:?|trigger|role|named?|exists:) ["']([\w.-]+)["']/g,
				),
				...text.matchAll(/["']([\w.-]+)["'] does not exist/g),
			])
			.map(([, name]) => name)
			.filter((name, i, all) => all.indexOf(name) === i),
	};
}

type Table = { schema: string; name: string };
/** A table or function as Hasura names it. One in the schema public can be a plain text. */
// Read from the setup, which has passed no schema yet.
const named = (raw: Raw): Table =>
	typeof raw === 'string'
		? { schema: 'public', name: raw }
		: {
				schema: String(Object(raw).schema ?? 'public'),
				name: String(Object(raw).name),
			};
const is = (one: Table, other: Table) =>
	one.schema === other.schema && one.name === other.name;
const list = (value: Raw): Raw[] => (Array.isArray(value) ? value : []);

/** Whether a change says that it worked. Nothing at all counts as well. */
const went = (raw: Raw) =>
	raw === null ||
	Object(raw).message === 'success' ||
	(typeof raw === 'object' && !Array.isArray(raw) && !Object.keys(raw).length);

type Source = {
	name: string;
	kind: string;
	tables: Loose[];
	functions: Loose[];
};

/** The Postgres family has the same commands, each under its own first word. */
const FAMILY: Record<string, string> = {
	postgres: 'pg',
	citus: 'citus',
	cockroach: 'cockroach',
};

class Call {
	private readonly target: Target;
	/** A request that changes something was accepted. */
	changed = false;
	/** The version of the setup that was looked at. With it, Hasura refuses a change when somebody else changed something since. */
	private version?: Raw;

	constructor(
		resolved: string,
		private readonly id: Id,
	) {
		const { baseUrl, key } = JSON.parse(resolved);
		this.target = {
			base: server(baseUrl),
			headers: { 'X-Hasura-Admin-Secret': key },
			secrets: [key],
			changed: () => {
				this.changed = true;
			},
		};
	}

	/** Stops before anything has changed. */
	refuse(why: string, status = 400): never {
		throw refusal(this.id, status, `Hasura ${this.id}: ${why}.`);
	}

	/** The request that does what the operation is for. */
	async main(body?: Raw, headers: Record<string, string> = {}): Promise<Raw> {
		const target = {
			...this.target,
			headers: { ...this.target.headers, ...headers },
		};
		return run(this.id, routes[this.id], target, { body }, problem);
	}

	/** One command of the setup or of the rows. */
	async command(type: string, args: Loose): Promise<Loose> {
		return Object(await this.main({ type, args }));
	}

	/** A change that answers with nothing but its success. */
	async change(type: string, args: Loose) {
		const raw = await this.main({ type, args });
		if (!went(raw) && !(Array.isArray(raw) && !raw.length)) this.unknown();
	}

	/** Changes on top of the setup that was looked at. All of them happen or none. */
	async changeAll(...steps: { type: string; args: Loose }[]) {
		const raw = await this.main({
			...(steps.length > 1 ? { type: 'bulk', args: steps } : steps[0]),
			resource_version: this.version,
		});
		if (
			!went(raw) &&
			!(Array.isArray(raw) && raw.length === steps.length && raw.every(went))
		)
			this.unknown();
	}

	unknown(): never {
		throw new Error(
			`Hasura accepted ${this.id}, but its reply has a shape that is not known. Check the outcome before retrying.`,
		);
	}

	/** A look at the setup before it. */
	async look(
		type: string,
		args: Loose = {},
		path = '/v1/metadata',
		more: Loose = {},
	): Promise<Raw> {
		const route: Route = {
			method: 'POST',
			path,
			body: 'json',
			whole: true,
			riskLevel: 'read',
			description: '',
		};
		return run(
			this.id,
			route,
			this.target,
			{ body: { type, args, ...more } },
			problem,
		);
	}

	async setup(): Promise<Loose> {
		const { resource_version, metadata } = Object(
			await this.look('export_metadata', {}, '/v1/metadata', { version: 2 }),
		);
		if (typeof resource_version !== 'number')
			this.refuse('the setup of Hasura could not be read');
		this.version = resource_version;
		return Object(metadata);
	}

	/** A database and what Hasura offers of it. */
	async source(name: Raw = 'default'): Promise<Source> {
		const found = list((await this.setup()).sources)
			.map(Object)
			.find((one) => one.name === name);
		if (!found)
			this.refuse(`no database is connected as ${name}. See sources.list`, 404);
		return {
			name: found.name,
			kind: String(found.kind),
			tables: list(found.tables).map(Object),
			functions: list(found.functions).map(Object),
		};
	}

	/** The same, for commands only Postgres has. */
	async postgres(name: Raw) {
		const source = await this.source(name);
		const word =
			FAMILY[source.kind] ??
			this.refuse(
				`${source.name} is not a Postgres database. The graphql operations work with it`,
			);
		return { ...source, command: (rest: string) => `${word}_${rest}` };
	}

	/** The columns and the primary key of a table. */
	async columns(source: Raw, table: Table) {
		const about = Object(
			await this.look('pg_get_table_info', { source, table }),
		);
		const columns = list(about.columns).map((one) => String(Object(one).name));
		if (!columns.length)
			this.refuse('there is no such table. See tables.list', 404);
		return { columns, key: list(about.primary_key).map(String) };
	}
}

export async function send(
	resolved: string,
	id: Id,
	args: Loose,
): Promise<Raw> {
	const call = new Call(resolved, id);
	const group = id.slice(0, id.indexOf('.'));
	const handlers: Record<
		string,
		(call: Call, id: Id, args: Loose) => Promise<Raw>
	> = {
		rows,
		graphql,
		sql,
		tables,
		relationships: tables,
		permissions: tables,
		functions: tables,
		eventTriggers: events,
		cronTriggers: times,
		scheduledEvents: times,
	};
	try {
		return await (id === 'functions.list' ? setup : (handlers[group] ?? setup))(
			call,
			id,
			args,
		);
	} catch (error) {
		// GraphQL is one request, so nothing went before it.
		throw call.changed && group !== 'graphql' ? partly(error) : error;
	}
}

/** The parts of a record that are there. */
const part = (record: Raw, names: readonly string[]): Loose =>
	Object.fromEntries(
		names
			.filter((name) => Object(record)[name] !== undefined)
			.map((name) => [name, Object(record)[name]]),
	);

/** Where an address leads, without the parts that can hold a key. */
export function place(raw: Raw) {
	if (typeof raw !== 'string') return undefined;
	const [, variable, rest] = /^(\{\{\w+\}\})(.*)$/s.exec(raw) ?? [];
	if (variable) return rest ? `${variable}/…` : variable;
	try {
		const { origin, pathname, search } = new URL(raw);
		return origin === 'null'
			? undefined
			: origin + (pathname.length > 1 || search ? '/…' : '');
	} catch {
		return undefined;
	}
}
const address = (record: Loose, name = 'webhook') => ({
	webhook: place(record[name]),
	webhook_from_env: record[`${name}_from_env`],
});
/** Names of headers. A value can be a key, so only the name of a variable is shown. */
const headerNames = (raw: Raw) =>
	list(raw).map((one) => part(one, ['name', 'value_from_env']));
const headers = (raw: Raw) =>
	raw === undefined
		? undefined
		: list(raw)
				.map(Object)
				.map(({ name, value, env }) =>
					env === undefined ? { name, value } : { name, value_from_env: env },
				);

/** A text of Hasura without the addresses in it, which can hold keys. */
const plain = (text: string) =>
	text.replace(/\b[a-z][a-z0-9+]*:\/\/[^\s"']+/gi, '[address]');

/** Problems with everything that hangs on them: a database, its driver and a joined service. */
const WHOLE = ['source', 'data_connector_agent', 'remote_schema'];

const problems = (raw: Raw) =>
	list(Object(raw).inconsistent_objects)
		.map(Object)
		.map(({ type, name, reason }) => ({
			type,
			name,
			reason:
				typeof reason === 'string' ? plain(reason).slice(0, 500) : undefined,
		}));

async function setup(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { name } = args;
	switch (id) {
		case 'server.getInfo': {
			const config = await call.main();
			const { is_consistent, inconsistent_objects } = Object(
				await call.look('get_inconsistent_metadata'),
			);
			return {
				...part(config, [
					'version',
					'is_function_permissions_inferred',
					'is_remote_schema_permissions_enabled',
					'is_allow_list_enabled',
					'is_jwt_set',
					'is_auth_hook_set',
					'default_naming_convention',
				]),
				consistent: is_consistent,
				problems: list(inconsistent_objects).length,
			};
		}
		case 'metadata.listProblems': {
			const found = await call.command('get_inconsistent_metadata', {});
			return { consistent: found.is_consistent, problems: problems(found) };
		}
		case 'metadata.reload': {
			const found = await call.command('reload_metadata', {
				reload_remote_schemas: args.remoteSchemas ?? true,
				recreate_event_triggers: false,
			});
			return { consistent: found.is_consistent, problems: problems(found) };
		}
		case 'metadata.dropProblems': {
			await call.setup();
			const found = problems(await call.look('get_inconsistent_metadata'));
			const names = (all: Raw[]) => JSON.stringify(all.map(String).sort());
			if (names(found.map((one) => one.name)) !== names(list(args.names)))
				call.refuse(
					'metadata.listProblems shows others now, so nothing was removed. Look at them again',
				);
			const whole = found.find(({ type }) => WHOLE.includes(String(type)));
			if (whole)
				call.refuse(
					`${whole.name ?? 'one of them'} is a whole ${whole.type === 'remote_schema' ? 'GraphQL service, which may only be out of reach for now. remoteSchemas.delete takes it out' : 'database, which may only be out of reach for now. The console of Hasura takes it out'}`,
				);
			await call.changeAll({ type: 'drop_inconsistent_metadata', args: {} });
			return { removed: found };
		}
		case 'sources.list': {
			const { sources } = await call.command('export_metadata', {});
			return {
				sources: list(sources)
					.map(Object)
					.map(({ name, kind, tables, functions }) => ({
						name,
						kind,
						tables: list(tables).length,
						functions: list(functions).length,
					})),
			};
		}
		case 'functions.list': {
			const { sources } = await call.command('export_metadata', {});
			const { source = 'default' } = args;
			const found = list(sources)
				.map(Object)
				.find((one) => one.name === source);
			if (!found)
				call.refuse(
					`no database is connected as ${source}. See sources.list`,
					404,
				);
			return {
				functions: list(found.functions)
					.map(Object)
					.map(({ function: raw, configuration, permissions: roles }) => ({
						...named(raw),
						exposed_as: Object(configuration).exposed_as,
						roles: list(roles).map((one) => Object(one).role),
					})),
			};
		}
		case 'remoteSchemas.list': {
			const { remote_schemas } = await call.command('export_metadata', {});
			return {
				remoteSchemas: list(remote_schemas)
					.map(Object)
					.map(({ name, comment, definition, permissions }) => ({
						name,
						comment,
						url: place(Object(definition).url),
						...part(definition, [
							'url_from_env',
							'timeout_seconds',
							'forward_client_headers',
						]),
						headers: headerNames(Object(definition).headers),
						roles: list(permissions).map((one) => Object(one).role),
					})),
			};
		}
		case 'remoteSchemas.add':
			await call.change('add_remote_schema', {
				name,
				comment: args.comment,
				definition: {
					url: args.url,
					headers: headers(args.headers),
					timeout_seconds: args.timeoutSeconds,
					forward_client_headers: false,
				},
			});
			return { done: true };
		case 'remoteSchemas.reload':
			await call.change('reload_remote_schema', { name });
			return { done: true };
		case 'remoteSchemas.delete':
			await call.change('remove_remote_schema', { name });
			return { deleted: true };
		case 'actions.list': {
			const { actions } = await call.command('export_metadata', {});
			return {
				actions: list(actions)
					.map(Object)
					.map(({ name, comment, definition, permissions }) => ({
						name,
						comment,
						type: Object(definition).type ?? 'mutation',
						...part(definition, [
							'kind',
							'output_type',
							'arguments',
							'timeout',
							'forward_client_headers',
						]),
						handler: place(Object(definition).handler),
						headers: headerNames(Object(definition).headers),
						roles: list(permissions).map((one) => Object(one).role),
					})),
			};
		}
		default: {
			const { rest_endpoints, query_collections } = await call.command(
				'export_metadata',
				{},
			);
			const query = (collection: Raw, name: Raw) => {
				const { definition } = Object(
					list(query_collections).find(
						(one) => Object(one).name === collection,
					),
				);
				return Object(
					list(Object(definition).queries).find(
						(one) => Object(one).name === name,
					),
				).query;
			};
			return {
				endpoints: list(rest_endpoints)
					.map(Object)
					.map(({ name, url, methods, comment, definition }) => ({
						name,
						methods,
						comment,
						url: `/api/rest/${url}`,
						query: query(
							Object(Object(definition).query).collection_name,
							Object(Object(definition).query).query_name,
						),
					})),
			};
		}
	}
}

const ACTIONS = ['select', 'insert', 'update', 'delete'];

/** What a role may do with a table, from the setup. */
const permissions = (entry: Loose) =>
	ACTIONS.flatMap((action) =>
		list(entry[`${action}_permissions`])
			.map(Object)
			.map(({ role, permission, comment }) => ({
				role,
				action,
				comment,
				...Object(permission),
			})),
	);
const relationships = (entry: Loose) =>
	['object', 'array'].flatMap((kind) =>
		list(entry[`${kind}_relationships`])
			.map(Object)
			.map(({ name, using }) => {
				const { manual_configuration: manual, foreign_key_constraint_on: key } =
					Object(using);
				return {
					name,
					kind,
					...(manual
						? { to: named(manual.remote_table), columns: manual.column_mapping }
						: {
								foreign_key:
									typeof key === 'object' && key
										? { ...key, ...(key.table && { table: named(key.table) }) }
										: key,
							}),
				};
			}),
	);

async function tables(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { name, cascade = false, role, action, tracked, search } = args;
	const table = named(args.table);
	const {
		command,
		kind,
		tables: offered,
		name: source,
	} = await call.postgres(args.source);
	const entry = offered.find((one) => is(named(one.table), table));
	const known = () =>
		entry ??
		call.refuse(
			'Hasura does not offer this table. See tables.list and tables.track',
			404,
		);
	const own = { source, table };
	switch (id) {
		case 'tables.list': {
			const found = await call.main({
				type: command('get_source_tables'),
				args: { source },
			});
			if (!Array.isArray(found)) return found;
			const all = found.map((raw) => {
				const one = named(raw);
				return {
					...one,
					tracked: offered.some((other) => is(named(other.table), one)),
				};
			});
			return {
				tables: all.filter(
					(one) =>
						(tracked === undefined || one.tracked === tracked) &&
						(search === undefined ||
							one.name.toLowerCase().includes(String(search).toLowerCase())),
				),
			};
		}
		case 'tables.get': {
			const about = await call.command(command('get_table_info'), own);
			if (!list(about.columns).length)
				call.refuse('there is no such table. See tables.list', 404);
			const setup = entry ?? {};
			return {
				...table,
				tracked: entry !== undefined,
				...part(about, ['type', 'insertable', 'updatable', 'deletable']),
				columns: about.columns,
				primary_key: about.primary_key ?? [],
				foreign_keys: Object.values(Object(about.foreign_keys))
					.map(Object)
					.map(({ foreign_table, column_mapping }) => ({
						columns: column_mapping,
						to: named(foreign_table),
					})),
				relationships: relationships(setup),
				permissions: permissions(setup),
				event_triggers: list(setup.event_triggers).map(
					(one) => Object(one).name,
				),
				computed_fields: list(setup.computed_fields).map(
					(one) => Object(one).name,
				),
			};
		}
		case 'tables.track':
			await call.changeAll({
				type: command('track_tables'),
				args: {
					allow_warnings: false,
					tables: list(args.tables).map((one) => ({
						source,
						table: named(one),
					})),
				},
			});
			return { done: true };
		case 'tables.untrack':
			known();
			await call.changeAll({
				type: command('untrack_table'),
				args: { ...own, cascade },
			});
			return { deleted: true };
		case 'relationships.suggest': {
			const found = await call.command(command('suggest_relationships'), {
				source,
				omit_tracked: true,
			});
			return {
				relationships: list(found.relationships)
					.map(Object)
					.map(({ type, from, to }) => ({
						kind: type,
						table: named(Object(from).table),
						to: named(Object(to).table),
						columns: Object.fromEntries(
							list(Object(from).columns).map((column, i) => [
								column,
								list(Object(to).columns)[i],
							]),
						),
					})),
			};
		}
		case 'relationships.create':
			known();
			await call.changeAll({
				type: command(`create_${args.kind}_relationship`),
				args: {
					...own,
					name,
					using: {
						manual_configuration: {
							remote_table: named(args.to),
							column_mapping: args.columns,
						},
					},
				},
			});
			return { done: true };
		case 'relationships.rename':
			known();
			await call.changeAll({
				type: command('rename_relationship'),
				args: { ...own, name, new_name: args.newName },
			});
			return { done: true };
		case 'relationships.delete':
			known();
			await call.changeAll({
				type: command('drop_relationship'),
				args: { ...own, relationship: name, cascade },
			});
			return { deleted: true };
		case 'permissions.set': {
			const permission = rule(call, args);
			const there = permissions(known()).find(
				(one) => one.role === role && one.action === action,
			);
			if (there && !args.replace)
				call.refuse(
					'the role has this permission already. See tables.get, and give replace to put this in its place',
				);
			// What the call does not name would be gone without a word.
			for (const [name, value] of Object.entries(there ?? {})) {
				if (
					nothing(name, value) ||
					['role', 'action', 'comment', 'columns', 'filter'].includes(name) ||
					(name === 'check' && action === 'insert')
				)
					continue;
				const given = NAMED[name];
				if (!given)
					call.refuse(
						`the permission has a setting that would be lost, ${name}. Change it in the console of Hasura`,
					);
				if (args[given] === undefined)
					call.refuse(
						`give ${given}, or ${given === 'aggregates' ? 'false' : 'null for none'}. The permission has one that would be gone, and tables.get shows it`,
					);
			}
			const whose = { ...own, role };
			const create = {
				type: command(`create_${action}_permission`),
				args: { ...whose, permission, comment: there?.comment },
			};
			await call.changeAll(
				...(there
					? [{ type: command(`drop_${action}_permission`), args: whose }]
					: []),
				create,
			);
			return { done: true, replaced: there !== undefined };
		}
		case 'permissions.delete':
			if (
				!permissions(known()).some(
					(one) => one.role === role && one.action === action,
				)
			)
				call.refuse('the role has no such permission. See tables.get', 404);
			await call.changeAll({
				type: command(`drop_${action}_permission`),
				args: { ...own, role },
			});
			return { deleted: true };
		case 'functions.track': {
			const about = named(args.function);
			if (args.exposedAs === 'query') {
				const { result } = Object(
					await call.look(
						kind === 'postgres' ? 'run_sql' : command('run_sql'),
						{ source, read_only: true, sql: volatile(about) },
						'/v2/query',
					),
				);
				if (!Array.isArray(result))
					call.refuse('the function could not be looked up');
				if (result.length > 1)
					call.refuse(
						'the database marks this function as VOLATILE, so it may change data, and a query should not. Leave exposedAs out, or mark it as STABLE if it only reads',
					);
			}
			await call.changeAll({
				type: command('track_function'),
				args: {
					source,
					function: about,
					...(args.exposedAs !== undefined && {
						configuration: { exposed_as: args.exposedAs },
					}),
				},
			});
			return { done: true };
		}
		default:
			await call.changeAll({
				type: command('untrack_function'),
				args: { source, function: named(args.function) },
			});
			return { deleted: true };
	}
}

/** Settings of a permission and what this operation calls them. */
const NAMED: Record<string, string> = {
	set: 'preset',
	check: 'after',
	limit: 'maxRows',
	allow_aggregations: 'aggregates',
};
/** Whether a setting is as good as not there. An empty list of root fields is one: it closes them all. */
const nothing = (name: string, value: Raw) =>
	value === undefined ||
	value === null ||
	value === false ||
	(typeof value === 'object' &&
		!Object.keys(value).length &&
		!name.endsWith('_root_fields'));

/** A permission in the words of Hasura. What does not belong to the action is refused, because Hasura would drop it. */
function rule(
	call: Call,
	{ action, rows, columns, preset, after, maxRows, aggregates }: Loose,
) {
	const all = (given: Raw) => (given === 'all' ? {} : given);
	const wrong = Object.entries({
		columns: columns !== undefined && action === 'delete',
		preset: preset !== undefined && action !== 'insert' && action !== 'update',
		after: after !== undefined && action !== 'update',
		maxRows: maxRows !== undefined && action !== 'select',
		aggregates: aggregates !== undefined && action !== 'select',
	}).find(([, is]) => is);
	if (wrong) call.refuse(`${wrong[0]} does not go with ${action}`);
	if (action !== 'delete' && columns === undefined)
		call.refuse('give the columns, or all');
	const fields = columns === 'all' ? '*' : columns;
	switch (action) {
		case 'select':
			return {
				columns: fields,
				filter: all(rows),
				limit: maxRows ?? undefined,
				allow_aggregations: aggregates ?? false,
			};
		case 'insert':
			return { columns: fields, check: all(rows), set: preset ?? undefined };
		case 'update':
			return {
				columns: fields,
				filter: all(rows),
				check: after ?? null,
				set: preset ?? undefined,
			};
		default:
			return { filter: all(rows) };
	}
}

async function rows(call: Call, id: Id, args: Loose): Promise<Raw> {
	const {
		source = 'default',
		where,
		limit = 50,
		offset,
		distinct,
		returning,
	} = args;
	const table = named(args.table);
	const own = { source, table };
	const changed = (raw: Loose) => ({
		affected: raw.affected_rows,
		rows: raw.returning,
	});
	switch (id) {
		case 'rows.list': {
			const found = await call.main({
				type: 'select',
				args: {
					...own,
					columns: args.columns ?? ['*'],
					where,
					order_by: args.orderBy,
					limit,
					offset,
				},
			});
			return { rows: found };
		}
		case 'rows.count':
			return call.command('count', { ...own, where, distinct });
		case 'rows.insert':
		case 'rows.upsert': {
			const { columns } = await call.columns(source, table);
			const added = list(args.rows).map(Object);
			const unknown = added
				.flatMap((row) => Object.keys(row))
				.find((name) => !columns.includes(name));
			if (unknown)
				call.refuse(`the table has no column ${unknown}. See tables.get`);
			const match = list(args.match).map(String);
			if (id === 'rows.insert')
				return changed(
					await call.command('insert', {
						...own,
						objects: added,
						returning: returning ?? columns,
					}),
				);
			if (
				added.some((row) =>
					match.some((name) => row[name] === undefined || row[name] === null),
				)
			)
				call.refuse('every row needs a value in the columns of match');
			// A column that only some rows have would be emptied in the others.
			const names = Object.keys(added[0]).sort().join();
			if (added.some((row) => Object.keys(row).sort().join() !== names))
				call.refuse(
					'give the same columns in every row. A column left out in one would be emptied there',
				);
			return changed(
				await call.command('insert', {
					...own,
					objects: added,
					returning: returning ?? columns,
					on_conflict: { action: 'update', constraint_on: match },
				}),
			);
		}
		default: {
			const { key } = await call.columns(source, table);
			const max = Number(args.max);
			if (!key.length)
				call.refuse(
					'this table has no primary key, so more rows than max could change. sql.run can change it',
				);
			const found = await call.look(
				'select',
				{ ...own, columns: key, where, limit: max + 1 },
				'/v2/query',
			);
			if (!Array.isArray(found))
				call.refuse('the rows could not be read, so nothing changed');
			const seen = list(found).map(Object);
			if (seen.length > max)
				call.refuse(`more than ${max} rows match, so nothing changed`);
			if (!seen.length) return { affected: 0, rows: returning && [] };
			// Only the rows seen here can change, whatever happens meanwhile.
			const these =
				key.length === 1
					? { [key[0]!]: { _in: seen.map((row) => row[key[0]!]) } }
					: {
							_or: seen.map((row) =>
								Object.fromEntries(
									key.map((name) => [name, { _eq: row[name] }]),
								),
							),
						};
			const target = { ...own, where: { _and: [where, these] }, returning };
			return changed(
				id === 'rows.delete'
					? await call.command('delete', target)
					: await call.command('update', {
							...target,
							$set: args.set,
							$inc: args.increase,
						}),
			);
		}
	}
}

const DEPTH = 7;
const TYPE = `kind name ${'ofType { kind name '.repeat(DEPTH)}${'}'.repeat(DEPTH)}`;
const FIELD = `name description args { name type { ${TYPE} } } type { ${TYPE} }`;
/** A type the way it is written in a query, such as [article!]!. */
// From an introspection, which has passed no schema yet.
function written(raw: Raw): string {
	const { kind, name, ofType } = Object(raw);
	return kind === 'NON_NULL'
		? `${written(ofType)}!`
		: kind === 'LIST'
			? `[${written(ofType)}]`
			: String(name);
}
const field = (raw: Raw) => {
	const { name, description, args, type } = Object(raw);
	return {
		name,
		type: written(type),
		description,
		...(list(args).length && {
			arguments: Object.fromEntries(
				list(args)
					.map(Object)
					.map((one) => [one.name, written(one.type)]),
			),
		}),
	};
};

async function graphql(call: Call, id: Id, args: Loose): Promise<Raw> {
	const {
		role,
		session,
		variables,
		operationName,
		kind,
		search,
		limit = 50,
		offset = 0,
		name,
	} = args;
	if (session !== undefined && role === undefined)
		call.refuse('session values only count for a role, so give role as well');
	const acting: Record<string, string> = {
		...Object(session),
		...(role !== undefined && { 'x-hasura-role': String(role) }),
	};
	const ask = async (query: string, more: Loose = {}) =>
		Object(Object(await call.main({ query, ...more }, acting)).data);
	switch (id) {
		case 'graphql.explain': {
			const found = await call.main({
				query: { query: args.query, variables, operationName },
				user: role === undefined ? undefined : acting,
			});
			// One field alone comes without a list in some versions.
			return { plans: Array.isArray(found) ? found : [found] };
		}
		case 'graphql.listFields': {
			const { __schema } = await ask(
				`{ __schema { type: ${kind}Type { fields { ${FIELD} } } } }`,
			);
			const all = list(Object(Object(__schema).type).fields)
				.map(field)
				.filter(
					(one) =>
						search === undefined ||
						String(one.name)
							.toLowerCase()
							.includes(String(search).toLowerCase()),
				);
			return {
				fields: all.slice(Number(offset), Number(offset) + Number(limit)),
				total: all.length,
			};
		}
		case 'graphql.getType': {
			const { __type } = await ask(
				`query ($name: String!) { __type(name: $name) { kind name description fields { ${FIELD} } inputFields { name description type { ${TYPE} } } enumValues { name } } }`,
				{ variables: { name } },
			);
			if (!__type)
				call.refuse('there is no such type, or the role may not see it', 404);
			const fields = __type.fields ?? __type.inputFields;
			return {
				...part(__type, ['name', 'kind', 'description']),
				fields: fields ? list(fields).map(field) : undefined,
				values: __type.enumValues
					? list(__type.enumValues).map((one) => Object(one).name)
					: undefined,
			};
		}
		default:
			return {
				data: Object(
					await call.main(
						{ query: args.query ?? args.mutation, variables, operationName },
						acting,
					),
				).data,
			};
	}
}

/** Volatile in the books of Postgres, but without an effect. */
const HARMLESS = [
	'random',
	'clock_timestamp',
	'timeofday',
	'gen_random_uuid',
	'uuid_generate_v4',
	'pg_total_relation_size',
	'pg_relation_size',
	'pg_table_size',
	'pg_indexes_size',
	'pg_database_size',
	'pg_tablespace_size',
];
const quoted = (name: string) =>
	`E'${name.replaceAll('\\', '\\\\').replaceAll("'", "''")}'`;
const among = (names: readonly string[]) =>
	(names.length ? names : ['']).map(quoted).join();
/**
 * Looks up which functions and operators can have an effect. A function that somebody made under a harmless name counts.
 * Without a bracket, (value).name runs only functions that can do with one value.
 */
const effects = ({
	called,
	fields,
	signs,
}: ReturnType<typeof names>) => `select p.proname from pg_catalog.pg_proc p
where p.provolatile = 'v' and (p.proname in (${among(called)}) or p.proname in (${among(fields)}) and p.pronargs >= 1 and p.pronargs - p.pronargdefaults <= 1
	and not 'pg_catalog.internal'::pg_catalog.regtype = any (p.proargtypes)) and not (p.proname in (${among(HARMLESS)}) and (
	p.pronamespace = 'pg_catalog'::pg_catalog.regnamespace or exists (
		select from pg_catalog.pg_depend d join pg_catalog.pg_extension e on e.oid = d.refobjid
		where d.classid = 'pg_catalog.pg_proc'::pg_catalog.regclass and d.objid = p.oid and d.deptype = 'e'
			and d.refclassid = 'pg_catalog.pg_extension'::pg_catalog.regclass and e.extname in ('uuid-ossp', 'pgcrypto'))))
union select o.oprname from pg_catalog.pg_operator o join pg_catalog.pg_proc p on p.oid = o.oprcode
where p.provolatile = 'v' and pg_catalog.strpos(${quoted(signs)}, o.oprname::text) > 0`;
/** Finds a function when it can have an effect. */
const volatile = ({
	schema,
	name,
}: Table) => `select p.proname from pg_catalog.pg_proc p join pg_catalog.pg_namespace n on n.oid = p.pronamespace
where p.provolatile = 'v' and n.nspname = ${quoted(schema)} and p.proname = ${quoted(name)}`;

async function sql(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { limit = 200, cascade = false } = args;
	const { name: source, kind } = await call.source(args.source);
	if (id === 'sql.run') {
		const command = kind === 'postgres' ? 'run_sql' : `${kind}_run_sql`;
		const { result, result_type } = await call.command(command, {
			source,
			sql: args.sql,
			cascade,
		});
		const [columns, ...found] = list(result);
		if (result_type === undefined)
			throw new Error(
				'Hasura accepted sql.run, but its reply has a shape that is not known. Check the outcome before retrying.',
			);
		return { columns: columns ?? [], rows: found };
	}
	if (kind !== 'postgres' && kind !== 'citus')
		call.refuse(
			'only Postgres can keep a query from changing something. sql.run works here',
		);
	const command = kind === 'citus' ? 'citus_run_sql' : 'run_sql';
	const statement = single(String(args.sql));
	const { result: known } = Object(
		await call.look(
			command,
			{ source, read_only: true, sql: effects(names(statement)) },
			'/v2/query',
		),
	);
	if (!Array.isArray(known))
		call.refuse('the functions in it could not be looked up');
	const risky = known.slice(1).map((row) => list(row)[0]);
	if (risky.length)
		call.refuse(
			`${risky.join(', ')} can have an effect outside this query, such as a change or a message. sql.run runs it`,
		);
	const { result } = await call.command(command, {
		source,
		read_only: true,
		sql: `select row_to_json(t)::text from (\n${statement}\n) t limit ${Number(limit) + 1}`,
	});
	if (!Array.isArray(result)) return { rows: result };
	const found = result.slice(1).map((row) => exactly(String(list(row)[0])));
	return {
		rows: found.slice(0, Number(limit)),
		more: found.length > Number(limit),
	};
}

const retries = (args: Loose, seconds: string, timeout: string) => ({
	num_retries: args.retries ?? 0,
	[seconds]: 10,
	[timeout]: args.timeoutSeconds ?? 60,
});

async function events(call: Call, id: Id, args: Loose): Promise<Raw> {
	const {
		source = 'default',
		name,
		limit = 50,
		offset = 0,
		status,
		eventId: event_id,
	} = args;
	const event = (raw: Raw) => {
		const about = Object(raw);
		// The payload names the operation, the row before and after it, and who did it.
		const { op, data } = Object(Object(about.payload).event ?? about.payload);
		return {
			...part(about, [
				'id',
				'created_at',
				'delivered',
				'error',
				'tries',
				'next_retry_at',
			]),
			operation: op,
			data,
		};
	};
	switch (id) {
		case 'eventTriggers.list': {
			const { sources } = await call.command('export_metadata', {});
			const found = list(sources)
				.map(Object)
				.find((one) => one.name === source);
			if (!found)
				call.refuse(
					`no database is connected as ${source}. See sources.list`,
					404,
				);
			return {
				eventTriggers: list(found.tables)
					.map(Object)
					.flatMap(({ table, event_triggers }) =>
						list(event_triggers)
							.map(Object)
							.map((one) => {
								const {
									insert,
									update,
									delete: gone,
									enable_manual,
								} = Object(one.definition);
								const columns = Object(update).columns;
								return {
									name: one.name,
									table: named(table),
									...address(one),
									on: [
										insert && 'insert',
										update &&
											`update (${Array.isArray(columns) ? columns.join(', ') : 'all'})`,
										gone && 'delete',
										enable_manual && 'manual',
									].filter(Boolean),
									headers: headerNames(one.headers),
									retry_conf: one.retry_conf,
								};
							}),
					),
			};
		}
		case 'eventTriggers.create': {
			const { insert, update, delete: gone, manual } = args;
			const all = { columns: '*' };
			await call.change('pg_create_event_trigger', {
				source,
				name,
				table: named(args.table),
				webhook: args.webhook,
				replace: false,
				insert: insert ? all : undefined,
				update:
					update === undefined
						? undefined
						: update === 'all'
							? all
							: { columns: update },
				delete: gone ? all : undefined,
				enable_manual: manual ?? false,
				headers: headers(args.headers),
				retry_conf: retries(args, 'interval_sec', 'timeout_sec'),
			});
			return { done: true };
		}
		case 'eventTriggers.delete':
			await call.change('pg_delete_event_trigger', { source, name });
			return { deleted: true };
		case 'eventTriggers.listEvents': {
			const found = await call.main({
				type: 'pg_get_event_logs',
				args: { source, name, status, limit, offset },
			});
			return { events: Array.isArray(found) ? found.map(event) : found };
		}
		case 'eventTriggers.getEvent': {
			const attempts = new Map<Raw, Raw>();
			for (let page = 0; ; page++) {
				const found = await call.command('pg_get_event_by_id', {
					source,
					event_id,
					invocation_log_limit: 100,
					invocation_log_offset: page * 100,
				});
				if (!found.event) call.refuse('there is no such event', 404);
				// An attempt made while the pages are read moves the others down, so one can come twice.
				for (const one of list(found.invocations))
					attempts.set(Object(one).id ?? one, one);
				const more = list(found.invocations).length === 100;
				if (more && page < 9) continue;
				const all = [...attempts.values()];
				const triggers = all.some(bare)
					? (await call.source(source)).tables.flatMap((table) =>
							list(table.event_triggers),
						)
					: [];
				const trigger = triggers.find(
					(one) => Object(one).name === Object(found.event).trigger_name,
				);
				return {
					event: event(found.event),
					attempts: all.map((one) => attempt(one, trigger)),
					...(more && { more }),
				};
			}
		}
		case 'eventTriggers.redeliver':
			await call.change('pg_redeliver_event', { source, event_id });
			return { queued: true };
		default:
			return call.command('pg_invoke_event_trigger', {
				source,
				name,
				payload: args.row,
			});
	}
}

/** The headers every request has. Only these exact names are known to hold no key. */
const USUAL = [
	'accept',
	'accept-encoding',
	'connection',
	'content-length',
	'content-type',
	'host',
	'user-agent',
];
/** Whether a call went out with the usual headers alone. What a variable put into one is not known here. */
const bare = (raw: Raw) => {
	const { headers } = Object(Object(raw).request);
	return (
		Array.isArray(headers) &&
		headers
			.map(Object)
			.every(
				({ name, value }) =>
					USUAL.includes(String(name).toLowerCase()) &&
					typeof value === 'string' &&
					!value.includes('{{'),
			)
	);
};

/** The words in the path of an address, which a service can repeat. Nothing when more of it can be a key, or when it is not known. */
function pathOf(trigger: Raw) {
	const {
		webhook,
		webhook_conf: whole = webhook,
		request_transform,
	} = Object(trigger);
	if (typeof whole !== 'string' || whole.includes('{{') || request_transform)
		return undefined;
	try {
		const { username, password, search, pathname } = new URL(whole);
		if (username || password || search) return undefined;
		return `${pathname} ${decodeURIComponent(pathname)}`
			.toLowerCase()
			.split(/[^\p{L}\p{N}_-]+/u)
			.filter((word) => word.length > 3);
	} catch {
		return undefined;
	}
}

/**
 * One attempt to deliver. What was sent along is left out, because it holds the keys. A service can repeat them,
 * so its answer is shown only when no key was sent. Otherwise its length has to do.
 */
function attempt(raw: Raw, trigger: Raw) {
	const about = Object(raw);
	const { body, message } = Object(Object(about.response).data);
	const said = body ?? message ?? undefined;
	const failed = body === undefined ? failure(message) : undefined;
	const text = typeof said === 'string' ? said : JSON.stringify(said);
	const path = bare(raw) ? pathOf(trigger) : undefined;
	const open =
		path && text && !path.some((word) => text.toLowerCase().includes(word));
	return {
		...part(about, ['id', 'event_id', 'created_at']),
		status: about.status ?? about.http_status,
		// The address can have been another one at the time, so paths go as well.
		response:
			failed ??
			(open
				? plain(text)
						.replace(/(^|[^\w/])\/[^\s"'<>]+/g, '$1[address]')
						.slice(0, 2000)
				: undefined),
		response_length: failed === undefined ? text?.length : undefined,
	};
}

/** Why a service could not be asked. Hasura puts its own request with the keys beside it, and some reasons quote a header. */
function failure(raw: Raw) {
	try {
		const { type, message } = Object(JSON.parse(String(raw)));
		if (type !== 'http_exception') return undefined;
		return plain(
			/^Connection failure/.test(String(message))
				? String(message)
				: String(message).split(':')[0]!,
		);
	} catch {
		return undefined;
	}
}

async function times(call: Call, id: Id, args: Loose): Promise<Raw> {
	const {
		name,
		type,
		trigger: trigger_name,
		status,
		limit = 50,
		offset = 0,
		eventId: event_id,
		webhook,
		payload,
		comment,
	} = args;
	const event = (raw: Raw) => {
		const { webhook_conf, ...about } = Object(raw);
		return {
			...part(about, [
				'id',
				'trigger_name',
				'scheduled_time',
				'status',
				'tries',
				'created_at',
				'next_retry_at',
				'payload',
				'comment',
			]),
			webhook: place(webhook_conf),
		};
	};
	switch (id) {
		case 'cronTriggers.list': {
			const { cron_triggers } = await call.command('get_cron_triggers', {});
			return {
				cronTriggers: list(cron_triggers)
					.map(Object)
					.map((one) => ({
						...part(one, [
							'name',
							'schedule',
							'payload',
							'comment',
							'retry_conf',
						]),
						...address(one),
						headers: headerNames(one.headers),
					})),
			};
		}
		case 'cronTriggers.create': {
			const there = list(
				Object(await call.look('get_cron_triggers')).cron_triggers,
			);
			if (there.some((one) => Object(one).name === name))
				call.refuse('there is a cron trigger with this name already');
			await call.change('create_cron_trigger', {
				name,
				webhook,
				schedule: args.schedule,
				payload,
				comment,
				include_in_metadata: true,
				headers: headers(args.headers) ?? [],
				retry_conf: {
					...retries(args, 'retry_interval_seconds', 'timeout_seconds'),
					tolerance_seconds: 21600,
				},
			});
			return { done: true };
		}
		case 'cronTriggers.delete':
			await call.change('delete_cron_trigger', { name });
			return { deleted: true };
		case 'scheduledEvents.list': {
			const found = await call.command('get_scheduled_events', {
				type,
				trigger_name,
				status,
				limit,
				offset,
				get_rows_count: true,
			});
			return {
				events: Array.isArray(found.events)
					? found.events.map(event)
					: found.events,
				total: found.count,
			};
		}
		case 'scheduledEvents.create': {
			if (Date.parse(String(args.at)) < Date.now())
				call.refuse('this time has passed');
			return call.command('create_scheduled_event', {
				webhook,
				schedule_at: args.at,
				payload,
				comment,
				headers: headers(args.headers) ?? [],
				retry_conf: {
					...retries(args, 'retry_interval_seconds', 'timeout_seconds'),
					tolerance_seconds: 21600,
				},
			});
		}
		case 'scheduledEvents.delete': {
			// Hasura answers "success" for an id that is not there.
			let there = false;
			for (let page = 0; !there; page++) {
				if (page === 100)
					call.refuse(
						'there are too many planned calls to look through, so nothing was deleted',
					);
				const { events } = Object(
					await call.look('get_scheduled_events', {
						type,
						trigger_name,
						status: ['scheduled'],
						limit: 1000,
						offset: page * 1000,
					}),
				);
				if (!Array.isArray(events))
					call.refuse(
						'the planned calls could not be read, so nothing was deleted',
					);
				there = list(events).some((one) => Object(one).id === event_id);
				if (list(events).length < 1000) break;
			}
			if (!there)
				call.refuse(
					'no planned call has this id. It may have been made already',
					404,
				);
			await call.change('delete_scheduled_event', { type, event_id });
			return { deleted: true };
		}
		default: {
			const found = await call.command('get_scheduled_event_invocations', {
				type,
				trigger_name,
				event_id,
				limit,
				offset,
			});
			if (!Array.isArray(found.invocations))
				return { attempts: found.invocations };
			const which = await behind(call, type, found.invocations.filter(bare));
			return {
				attempts: found.invocations.map((one) => attempt(one, which(one))),
			};
		}
	}
}

/** Finds what made a planned call: its cron trigger, or the call itself. */
async function behind(call: Call, type: Raw, attempts: Raw[]) {
	const key = (raw: Raw) =>
		type === 'cron'
			? Object(Object(Object(raw).request).payload).name
			: Object(raw).event_id;
	const wanted = new Set(attempts.map(key));
	const found = new Map<Raw, Raw>();
	for (let page = 0; wanted.size > found.size && page < 10; page++) {
		const { cron_triggers, events } = Object(
			await (type === 'cron'
				? call.look('get_cron_triggers')
				: call.look('get_scheduled_events', {
						type,
						limit: 1000,
						offset: page * 1000,
					})),
		);
		for (const one of list(cron_triggers ?? events).map(Object)) {
			const id = type === 'cron' ? one.name : one.id;
			if (wanted.has(id)) found.set(id, one);
		}
		if (type === 'cron' || list(events).length < 1000) break;
	}
	return (raw: Raw) => found.get(key(raw));
}
