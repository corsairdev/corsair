import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { hasuraEndpointInputSchemas as inputs } from './index';
import { names, only } from './language';
import { exact, exactly } from './numbers';

const ORIGIN = 'https://my-app.hasura.app';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const run = (id: Id, args: object) => send(options, id, { ...args });

beforeEach(() => {
	calls = [];
	jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

const T = { schema: 'shop', name: 'article' };
const NO = '00000000-0000-4000-8000-000000000000';
const refused = (
	code: string,
	error = 'vendor words',
	more: object = {},
	status = 400,
) => json({ error, path: '$', code, ...more }, status);
const secret = 'https://hooks.example.org/key-in-path?token=key-in-query';
const keys = [
	{ name: 'X-Env', value_from_env: 'KEY' },
	{ name: 'X-Plain', value: 'key-in-header' },
];

/** A small Hasura, by command. */
const hasura = (): Record<string, unknown> => ({
	export_metadata: {
		version: 3,
		sources: [
			{
				name: 'default',
				kind: 'postgres',
				configuration: {
					connection_info: { database_url: 'postgres://a:key-in-url@db/x' },
				},
				functions: [
					{ function: 'plain' },
					{
						function: { schema: 'shop', name: 'find' },
						configuration: { exposed_as: 'query' },
					},
				],
				tables: [
					{ table: 'logbook' },
					{
						table: T,
						object_relationships: [
							{
								name: 'author',
								using: { foreign_key_constraint_on: 'author_id' },
							},
							{
								name: 'editor',
								using: {
									manual_configuration: {
										remote_table: 'person',
										column_mapping: { editor_id: 'id' },
									},
								},
							},
						],
						array_relationships: [
							{
								name: 'notes',
								using: {
									foreign_key_constraint_on: {
										table: { schema: 'shop', name: 'note' },
										column: 'article_id',
									},
								},
							},
						],
						select_permissions: [
							{
								role: 'editor',
								permission: {
									columns: ['id'],
									filter: {},
									limit: 5,
									computed_fields: [],
								},
							},
							{
								role: 'odd',
								permission: {
									columns: ['id'],
									filter: {},
									query_root_fields: ['select'],
								},
							},
							{
								role: 'closed',
								permission: {
									columns: ['id'],
									filter: {},
									query_root_fields: [],
								},
							},
							{
								role: 'sums',
								comment: 'Shown on the site',
								permission: {
									columns: ['id'],
									filter: {},
									allow_aggregations: true,
								},
							},
						],
						insert_permissions: [
							{
								role: 'editor',
								permission: {
									columns: ['title'],
									check: { id: 5 },
									set: { author_id: 'X-Hasura-User-Id' },
									backend_only: false,
								},
							},
						],
						update_permissions: [
							{
								role: 'editor',
								permission: {
									columns: ['title'],
									filter: {},
									check: { id: 5 },
									set: {},
								},
							},
							{
								role: 'free',
								permission: {
									columns: ['title'],
									filter: {},
									check: null,
									set: {},
								},
							},
						],
						event_triggers: [
							{
								name: 'changed',
								webhook: secret,
								headers: keys,
								retry_conf: { num_retries: 1 },
								definition: {
									enable_manual: true,
									insert: { columns: '*' },
									update: { columns: ['title'] },
								},
							},
							{
								name: 'env',
								webhook_from_env: 'HOOK',
								definition: {
									enable_manual: false,
									delete: { columns: '*' },
									update: { columns: '*' },
								},
							},
						],
					},
				],
			},
			{ name: 'sales', kind: 'mssql', tables: [], functions: [] },
			{ name: 'far', kind: 'citus', tables: [{ table: T }], functions: [] },
		],
		remote_schemas: [
			{
				name: 'weather',
				definition: { url: secret, headers: keys, timeout_seconds: 60 },
				permissions: [{ role: 'editor' }],
			},
		],
		actions: [
			{
				name: 'send',
				definition: {
					handler: `{{HOOK}}/key-in-path`,
					headers: keys,
					output_type: 'Done',
				},
				permissions: [{ role: 'editor' }],
			},
		],
		query_collections: [
			{ name: 'c', definition: { queries: [{ name: 'q', query: '{ a }' }] } },
		],
		rest_endpoints: [
			{
				name: 'a',
				url: 'a/:id',
				methods: ['GET'],
				definition: { query: { collection_name: 'c', query_name: 'q' } },
			},
		],
	},
	pg_get_table_info: {
		type: 'table',
		columns: [
			{ name: 'id', type: 'integer' },
			{ name: 'title', type: 'text' },
		],
		primary_key: ['id'],
		foreign_keys: {
			a: { foreign_table: 'person', column_mapping: { editor_id: 'id' } },
		},
	},
	pg_get_source_tables: [
		{ name: 'article', schema: 'shop' },
		{ name: 'other', schema: 'shop' },
		'logbook',
	],
	get_inconsistent_metadata: {
		is_consistent: false,
		inconsistent_objects: [
			{
				type: 'table',
				name: 'x',
				reason: 'cannot reach postgres://a:key-in-url@db/x now',
				definition: { a: 'key-in-setup' },
			},
		],
	},
	select: [{ id: 5 }, { id: 6 }],
	count: { count: 2 },
	insert: { affected_rows: 1, returning: [{ id: 5 }] },
	update: { affected_rows: 2, returning: [] },
	delete: { affected_rows: 2 },
	bulk: [{ message: 'success' }, { message: 'success' }],
	run_sql: {
		result_type: 'TuplesOk',
		result: [['row_to_json'], ['{"a":1}'], ['{"a":9007199254740993}']],
	},
});

/** Answers by command. What is not in the table is done. */
function serve(more: Record<string, unknown> = {}) {
	const table: Record<string, unknown> = { ...hasura(), ...more };
	jest.mocked(fetch).mockImplementation(async (url, init) => {
		const { pathname } = new URL(String(url));
		const body = JSON.parse(String(init?.body ?? 'null'));
		calls.push({ method: init?.method, url: pathname, body });
		sent.push(new Headers(init?.headers));
		const found = table[body?.type ?? pathname];
		const answer =
			typeof found === 'function' ? found(body.args ?? body) : found;
		if (answer === undefined) return json({ message: 'success' });
		if (body?.version === 2 && !(answer instanceof Response))
			return json({ resource_version: 7, metadata: answer });
		return answer instanceof Response ? answer.clone() : json(answer);
	});
}
let sent: Headers[] = [];
beforeEach(() => {
	sent = [];
});
// Each test checks its own body.
const bodies = () =>
	calls.map(({ body }) => body) as {
		type: string;
		args: Record<string, unknown>;
	}[];
const changes = () =>
	bodies().filter(
		({ type }) =>
			!/^(export|get|pg_get|citus_get)_|^(select|count)$/.test(type),
	);
const says = async (id: Id, args: object) =>
	(await failure(run(id, args))).message;
const valid = (id: Id, args: object) => inputs[id].safeParse(args).success;
const HIDDEN = /key-in-/;

it('reads an address as people copy it', () => {
	for (const [raw, base] of [
		['my-app.hasura.app', 'https://my-app.hasura.app'],
		[
			'https://my-app.hasura.app/console/data/default',
			'https://my-app.hasura.app',
		],
		['https://my-app.hasura.app/v1/graphql', 'https://my-app.hasura.app'],
		[
			'https://example.org/hasura/v1alpha1/config',
			'https://example.org/hasura',
		],
		['http://localhost:8080/', 'http://localhost:8080'],
	])
		expect(server(raw!)).toBe(base);
	for (const raw of [
		'http://my-app.hasura.app',
		'https://a:b@my-app.hasura.app',
		'https://my-app.hasura.app\\@evil.example',
		'',
	])
		expect(() => server(raw)).toThrow('Invalid server URL');
});

it.each([
	{},
	{ title: {} },
	{ title: null },
	{ title: { _eq: null } },
	{ title: { _nin: [] } },
	{ title: { _ilike: '%%' } },
	{ title: { _regex: '.*' } },
	{ title: { _eq: 'x', _neq: {} } },
	{ _id: { _eq: null } },
	{ _and: [] },
	{ _and: { title: { _eq: 'x' } } },
	{ _or: [{ title: { _eq: 'x' } }, {}] },
	{ $or: [{}] },
	{ _not: {} },
	{ _not: 'x' },
	{ author: {} },
	{ author: { name: {} } },
	{ data: { _contains: {} } },
	{ _exists: { _table: T, _where: {} } },
	{ _exists: { _table: T } },
])('refuses the filter %j', (where) => {
	for (const id of ['rows.list', 'rows.count'] as const)
		expect(valid(id, { table: T, where })).toBe(false);
	expect(valid('rows.delete', { table: T, where, max: 1 })).toBe(false);
	expect(
		valid('permissions.set', {
			table: T,
			role: 'a',
			action: 'delete',
			rows: where,
		}),
	).toBe(false);
});

it.each([
	{ id: 5 },
	{ title: { _ilike: '%a%' } },
	{ _id: { _eq: 5 } },
	{ title: { _is_null: false } },
	{ data: { _contains: { a: null } } },
	{ data: { _cast: { String: { _like: '%a%' } } } },
	{ _or: [{ id: { _in: [1] } }, { _not: { author: { name: { _eq: 'x' } } } }] },
	{ _exists: { _table: T, _where: { id: { _eq: 'X-Hasura-User-Id' } } } },
])('takes the filter %j as it is', async (where) => {
	expect(valid('rows.list', { table: T, where })).toBe(true);
	serve();
	await run('rows.list', { table: T, where });
	expect(bodies()).toEqual([
		{
			type: 'select',
			args: { source: 'default', table: T, columns: ['*'], where, limit: 50 },
		},
	]);
});

it('takes no number that has changed on its way', () => {
	expect(
		valid('rows.list', { table: T, where: { id: { _eq: 2 ** 60 } } }),
	).toBe(false);
	expect(
		valid('rows.insert', { table: T, rows: [{ data: { a: [2 ** 60] } }] }),
	).toBe(false);
	expect(
		valid('rows.update', {
			table: T,
			where: { id: 5 },
			max: 1,
			set: { a: 2 ** 60 },
		}),
	).toBe(false);
	expect(
		valid('graphql.query', { query: '{ a }', variables: { a: 2 ** 60 } }),
	).toBe(false);
	expect(
		valid('rows.insert', {
			table: T,
			rows: [{ a: 1.5, b: '1152921504606846976' }],
		}),
	).toBe(true);
});

it('gives long numbers as text and leaves the rest alone', async () => {
	const text =
		'[{"a":9007199254740993,"b":-12345678901234567890.12,"c":0.30000000000000004,"d":1234567890123456,"e":"9007199254740993 \\" 9007199254740993","f":1.50,"g":[9007199254740993]}]';
	serve({ select: new Response(text) });
	expect(await run('rows.list', { table: T })).toEqual({
		rows: [
			{
				a: '9007199254740993',
				b: '-12345678901234567890.12',
				c: 0.30000000000000004,
				d: 1234567890123456,
				e: '9007199254740993 " 9007199254740993',
				f: 1.5,
				g: ['9007199254740993'],
			},
		],
	});
});

it('changes only the rows it has seen', async () => {
	serve();
	const where = { title: { _eq: 'x' } };
	expect(
		await run('rows.update', {
			table: T,
			where,
			max: 2,
			set: { title: 'y' },
			increase: { views: 1 },
		}),
	).toEqual({ affected: 2, rows: [] });
	expect(bodies().slice(1)).toEqual([
		{
			type: 'select',
			args: { source: 'default', table: T, columns: ['id'], where, limit: 3 },
		},
		{
			type: 'update',
			args: {
				source: 'default',
				table: T,
				where: { _and: [where, { id: { _in: [5, 6] } }] },
				$set: { title: 'y' },
				$inc: { views: 1 },
			},
		},
	]);
});

it.each(['rows.update', 'rows.delete'] as const)(
	'%s stops at max',
	async (id) => {
		serve();
		const args = {
			table: T,
			where: { id: { _gt: 1 } },
			max: 1,
			...(id === 'rows.update' && { set: { title: 'y' } }),
		};
		expect(await says(id, args)).toContain(
			'more than 1 rows match, so nothing changed',
		);
		serve({ select: [] });
		expect(await run(id, args)).toEqual({ affected: 0, rows: undefined });
		expect(changes()).toEqual([]);
	},
);

it('names rows by all columns of their key, and changes nothing where there is none', async () => {
	const table = (primary_key: string[] | null) => ({
		columns: [{ name: 'a' }, { name: 'b' }],
		primary_key,
	});
	serve({ pg_get_table_info: table(['a', 'b']), select: [{ a: 1, b: 2 }] });
	const args = { table: 'pair', where: { a: 1 }, max: 1 };
	await run('rows.delete', args);
	expect(changes()[0]!.args).toMatchObject({
		table: { schema: 'public', name: 'pair' },
		where: { _and: [{ a: 1 }, { _or: [{ a: { _eq: 1 }, b: { _eq: 2 } }] }] },
	});
	calls = [];
	// Without a key nothing keeps a row that comes in between from changing too.
	serve({ pg_get_table_info: table(null) });
	expect(await says('rows.delete', args)).toContain('has no primary key');
	expect(await says('rows.update', { ...args, set: { b: 1 } })).toContain(
		'has no primary key',
	);
	serve({ select: { rows: [] } });
	expect(
		await says('rows.delete', { ...args, table: T, where: { id: { _eq: 1 } } }),
	).toContain('could not be read');
	expect(changes()).toEqual([]);
});

it('adds rows and gives back every column', async () => {
	serve();
	expect(
		await run('rows.insert', { table: T, rows: [{ title: 'x' }] }),
	).toEqual({ affected: 1, rows: [{ id: 5 }] });
	expect(changes()).toEqual([
		{
			type: 'insert',
			args: {
				source: 'default',
				table: T,
				objects: [{ title: 'x' }],
				returning: ['id', 'title'],
			},
		},
	]);
	expect(
		await says('rows.insert', {
			table: T,
			rows: [{ title: 'x' }, { nope: 1 }],
		}),
	).toContain('the table has no column nope');
	expect(changes()).toHaveLength(1);
});

it('writes over a row only by the columns given', async () => {
	serve();
	await run('rows.upsert', {
		table: T,
		rows: [{ id: 5, title: 'x' }],
		match: ['id'],
		returning: ['id'],
	});
	expect(changes()[0]!.args).toEqual({
		source: 'default',
		table: T,
		objects: [{ id: 5, title: 'x' }],
		returning: ['id'],
		on_conflict: { action: 'update', constraint_on: ['id'] },
	});
	for (const [rows, why] of [
		[[{ id: 5, title: 'x' }, { id: 6 }], 'same columns in every row'],
		[[{ title: 'x' }], 'needs a value in the columns of match'],
		[[{ id: null, title: 'x' }], 'needs a value in the columns of match'],
	] as const)
		expect(
			await says('rows.upsert', { table: T, rows, match: ['id'] }),
		).toContain(why);
	expect(changes()).toHaveLength(1);
});

it.each([
	['select 1', undefined],
	[' /* a /* b */ */ (select 1) union (select 2);\n-- end', undefined],
	[
		"values ('a;b''c $$;)$$', E'\\';', \"a;)$$\", a$b$, 1.5e3, .5, 1.)",
		undefined,
	],
	["select ((a).b).c, d[1].e, f .g from h where 1<2 and i.j='x'", undefined],
	['table shop.article', undefined],
	['with a as (select 1) select * from a', undefined],
	['', 'starts with SELECT'],
	['delete from a', 'starts with SELECT'],
	['explain analyze delete from a', 'starts with SELECT'],
	['"select" 1', 'starts with SELECT'],
	['select 1; delete from a', 'Give one statement'],
	['select 1;;', 'Give one statement'],
	['select $$a$$', 'a $ outside of names and quotes'],
	[
		`select $${'a'.repeat(70)}$ ' $${'a'.repeat(70)}$) t; commit; delete from a; select (select $${'a'.repeat(70)}$ ' $${'a'.repeat(70)}$`,
		'a $ outside of names and quotes',
	],
	['select "a"$b$ ; commit; $b$', 'a $ outside of names and quotes'],
	['select $1', 'a $ outside of names and quotes'],
	[
		'select 1a$b$) t; commit; delete from a; select (2 c$b$',
		'a number runs into a letter',
	],
	["select 1e'\\' ; commit; --'", 'a number runs into a letter'],
	['select 1.e, 2', 'a number runs into a letter'],
	['select 1 -- \r; commit', 'Give one statement'],
	['select 1) t; commit; select (1', 'brackets'],
	['select 1) t cross join (select 2', 'brackets'],
	['select (1', 'brackets'],
	["select 'a", 'a text in quotes has no end'],
	['select 1 /* /* */', 'a comment has no end'],
	["select '\\' ; delete from a; --'", "needs E'"],
	["select u&'\\0027'", 'U& in front'],
	['select U&"a"', 'U& in front'],
	['select * from HDB_CATALOG.hdb_metadata', 'holds passwords or keys'],
	['select * from "hdb_catalog".hdb_metadata', 'holds passwords or keys'],
	['select * from pg_shadow', 'holds passwords or keys'],
	[
		'select * from information_schema.user_mapping_options',
		'holds passwords or keys',
	],
	[
		"select table_to_xml('hdb_catalog.hdb_metadata'::regclass, true, false, '')",
		'hdb_catalog holds passwords or keys',
	],
	[
		"select table_to_xml(('hdb_' || 'catalog.hdb_metadata')::regclass, true, false, '')",
		'table_to_xml runs or shows what a text names',
	],
	[
		"select SCHEMA_TO_XML ('a', true, false, '')",
		'schema_to_xml runs or shows',
	],
	[
		"select * from crosstab ('select 1')",
		'crosstab runs or shows what a text names',
	],
	[
		'select (\'delete from a\'::text) . "crosstab2"',
		'crosstab2 runs or shows what a text names',
	],
])('looks at the SQL %j first', (sql, why) => {
	const { success, error } = inputs['sql.query'].safeParse({ sql });
	expect(success).toBe(why === undefined);
	if (why) expect(error?.issues.at(-1)?.message).toContain(why);
});

it('runs a query so that it can change nothing', async () => {
	const answer = hasura().run_sql;
	serve({
		run_sql: ({ sql }: { sql: string }) =>
			sql.includes('pg_proc')
				? { result_type: 'TuplesOk', result: [['proname']] }
				: answer,
	});
	expect(
		await run('sql.query', {
			sql: 'select count (*), "Odd\'s" (1), RANDOM() from a -- x\n;',
			limit: 1,
		}),
	).toEqual({ rows: [{ a: 1 }], more: true });
	expect(changes().map(({ args }) => args)).toEqual([
		{
			source: 'default',
			read_only: true,
			sql: expect.stringContaining(
				"p.proname in (E'count',E'Odd''s',E'random') or",
			),
		},
		{
			source: 'default',
			read_only: true,
			sql: 'select row_to_json(t)::text from (\nselect count (*), "Odd\'s" (1), RANDOM() from a -- x\n\n) t limit 2',
		},
	]);
	expect(await run('sql.query', { sql: 'select a from b' })).toEqual({
		rows: [{ a: 1 }, { a: '9007199254740993' }],
		more: false,
	});
});

it.each([
	[
		'select pg_catalog . PG_Notify /* x */ (1), É(2)',
		['pg_notify', 'É', 'é'],
		[],
	],
	[
		'select (\'a\'::text).pg_read_file, a."Touch", (b.c). /* x */ d',
		['select'],
		['pg_read_file', 'Touch', 'c', 'd'],
	],
	['select a, 1.5, b', [], []],
	['select "a\\"(1)', ['a\\'], []],
])('finds the names that can run something in %s', (sql, called, fields) => {
	expect(names(sql)).toMatchObject({ called, fields });
});

it('looks up operators too', async () => {
	serve({
		run_sql: { result_type: 'TuplesOk', result: [['proname'], ['@+@']] },
	});
	expect(await says('sql.query', { sql: 'select @+@1 - "a\\".b' })).toContain(
		'@+@ can have an effect outside this query',
	);
	const { sql } = changes()[0]!.args;
	// A \ is doubled, so that it can't end a text in any setting of Postgres.
	expect(sql).toContain("strpos(E' @+@0 - .', o.oprname::text) > 0");
	expect(sql).toContain("p.proname in (E'b') and p.pronargs >= 1");
	await says('sql.query', { sql: 'select "a\\"(1)' });
	expect(changes()[1]!.args.sql).toContain("p.proname in (E'a\\\\') or");
});

it('refuses functions with an effect of their own', async () => {
	serve({
		run_sql: { result_type: 'TuplesOk', result: [['proname'], ['pg_notify']] },
	});
	expect(
		await says('sql.query', {
			sql: "select pg_catalog . pg_notify /* x */ ('a', 'b')",
		}),
	).toContain('pg_notify can have an effect outside this query');
	expect(changes()).toHaveLength(1);
	serve({ run_sql: { result_type: 'CommandOk', result: null } });
	expect(await says('sql.query', { sql: 'select a()' })).toContain(
		'could not be looked up',
	);
});

it('picks the SQL command of the database', async () => {
	serve({ mssql_run_sql: { result_type: 'CommandOk', result: null } });
	expect(
		await run('sql.run', {
			source: 'sales',
			sql: 'drop table a',
			cascade: true,
		}),
	).toEqual({ columns: [], rows: [] });
	expect(changes()).toEqual([
		{
			type: 'mssql_run_sql',
			args: { source: 'sales', sql: 'drop table a', cascade: true },
		},
	]);
	expect(
		await says('sql.query', { source: 'sales', sql: 'select 1' }),
	).toContain('only Postgres');
	expect(await says('sql.run', { source: 'nope', sql: 'select 1' })).toContain(
		'no database is connected as nope',
	);
	expect(await says('tables.list', { source: 'sales' })).toContain(
		'sales is not a Postgres database',
	);
	await run('tables.untrack', { source: 'far', table: T });
	expect(changes().at(-1)).toEqual({
		type: 'citus_untrack_table',
		args: { source: 'far', table: T, cascade: false },
		resource_version: 7,
	});
});

it.each([
	['{ a }', 'query'],
	[
		'query mutation($a: [Int] = [1]) @x(a: "}") { a(b: { c: "mutation {" }) }',
		'query',
	],
	['# mutation { a }\nfragment f on T { a } query { ...f }', 'query'],
	['{ a(b: """ } mutation { a } # """, c: """""") }', 'query'],
	['{ a(b: """ } mutation { "a" \\""" """) }', undefined],
	['{ a(b: """ "\\""") } mutation { c } { a(b: """#"""\n) }', undefined],
	['{ a(b: """\\\\""") } mutation { c } { a(b: """#"""\n) }', undefined],
	['mutation query { a }', 'mutation'],
	['mutation A { a } mutation B { b } fragment f on T { a }', 'mutation'],
	['{ a } mutation { b }', undefined],
	['{ a }, mutation { b }', undefined],
	['#\rmutation { a }', 'mutation'],
	['# """\rmutation { a } # """', 'mutation'],
	['{ a } #"\nmutation { b } #"', undefined],
	['subscription { a }', undefined],
	['fragment f on T { a }', undefined],
	['{ a', undefined],
	['{ a } }', undefined],
	['{ a(b: "x\n") } mutation { c } "', undefined],
	['query', undefined],
	['', undefined],
])('tells what %j is', (document, kind) => {
	expect(valid('graphql.query', { query: document })).toBe(kind === 'query');
	expect(valid('graphql.explain', { query: document })).toBe(kind === 'query');
	expect(valid('graphql.mutate', { mutation: document })).toBe(
		kind === 'mutation',
	);
});

/** The kinds of the operations the way Hasura splits a document (blockString in its Parser.hs). */
function split(text: string) {
	const NEXT: Record<string, [quote: string, slash: string, other: string]> = {
		text: ['open', 'escaped', 'text'],
		open: ['closed', 'text', 'text'],
		closed: ['done', 'text', 'text'],
		escaped: ['one', 'text', 'text'],
		one: ['two', 'text', 'text'],
		two: ['text', 'text', 'text'],
	};
	const kinds: string[] = [];
	for (let i = 0, depth = 0; i < text.length; ) {
		if (text[i] === '#') i = `${text}\n`.indexOf('\n', i);
		else if (text.startsWith('"""', i)) {
			i += 3;
			for (let state = 'text'; state !== 'done'; i++) {
				if (i >= text.length) return [];
				state = NEXT[state]![text[i] === '"' ? 0 : text[i] === '\\' ? 1 : 2];
			}
		} else if (text[i] === '"') {
			const [whole] = /^"(?:[^"\\]|\\[^])*"/.exec(text.slice(i)) ?? [];
			if (!whole) return [];
			i += whole.length;
		} else {
			const [token] = /^(\w+|[^])/.exec(text.slice(i))!;
			if (depth === 0 && token === '{' && kinds.at(-1) !== 'mutation')
				kinds.push('query');
			if (depth === 0 && token === 'mutation') kinds.push(token);
			depth += '{('.includes(token) ? 1 : '})'.includes(token) ? -1 : 0;
			i += token.length;
		}
	}
	return kinds;
}

it('never takes a mutation for a query, whatever is in a text', () => {
	const signs = ['', '"', '\\', '#', '\n', 'x'];
	const texts = [
		...new Set(
			signs.flatMap((a) => signs.flatMap((b) => signs.map((c) => a + b + c))),
		),
	];
	const wrong: string[] = [];
	for (const one of texts)
		for (const two of texts) {
			const document = `{a(x:"""${one}"""){b}} mutation{c} {a(x:"""${two}"""\n){b}}`;
			if (only(document, 'query') && split(document).includes('mutation'))
				wrong.push(document);
		}
	expect(wrong).toEqual([]);
	expect(split('{a(x:""" "\\"""){b}} mutation{c} {a(x:"""#"""\n){b}}')).toEqual(
		['query', 'mutation'],
	);
	expect(only('{a(x:"""# } mutation {"""){b}}', 'query')).toBe(true);
});

it('says when the secret is wrong, also where the answer looks good', async () => {
	const denied = (
		path: string,
		message = 'invalid \"x-hasura-admin-secret\"/\"x-hasura-access-key\"',
	) => ({ errors: [{ message, extensions: { path, code: 'access-denied' } }] });
	serve({ '/v1/graphql': denied('$') });
	for (const [id, args] of [
		['graphql.query', { query: '{ a }' }],
		['graphql.mutate', { mutation: 'mutation { a }' }],
		['graphql.listFields', { kind: 'query' }],
	] as const) {
		const error = await failure(run(id, args));
		expect(error).toMatchObject({ status: 401 });
		expect(error.message).toBe(
			`Hasura ${id} failed (401 access-denied): the credentials were not accepted. Check the admin secret.`,
		);
	}
	// A joined service can say it of itself, after other parts of the document have run.
	for (const other of [denied('$.b'), denied('$', 'no')]) {
		serve({ '/v1/graphql': other });
		const error = await failure(
			run('graphql.mutate', { mutation: 'mutation { a }' }),
		);
		expect(error).not.toHaveProperty('status');
		expect(error.message).toMatch(/Check the outcome before retrying\.$/);
	}
});

it('asks as a role', async () => {
	serve({
		'/v1/graphql': { data: { a: 1 } },
		'/v1/graphql/explain': { field: 'a', sql: 'SELECT', plan: ['x'] },
	});
	const args = {
		query: '{ a }',
		role: 'editor',
		session: { 'x-hasura-user-id': '5' },
	};
	expect(await run('graphql.query', args)).toEqual({ data: { a: 1 } });
	expect([
		sent[0]!.get('x-hasura-role'),
		sent[0]!.get('X-Hasura-User-Id'),
		sent[0]!.get('X-Hasura-Admin-Secret'),
	]).toEqual(['editor', '5', 'fixture']);
	expect(await run('graphql.explain', args)).toEqual({
		plans: [{ field: 'a', sql: 'SELECT', plan: ['x'] }],
	});
	expect(calls[1]!.body).toEqual({
		query: { query: '{ a }' },
		user: { 'x-hasura-role': 'editor', 'x-hasura-user-id': '5' },
	});
	expect(await says('graphql.query', { ...args, role: undefined })).toContain(
		'give role as well',
	);
	for (const name of [
		'x-hasura-role',
		'X-Hasura-Admin-Secret',
		'authorization',
		'x-hasura-a\nb',
	])
		expect(valid('graphql.query', { ...args, session: { [name]: 'x' } })).toBe(
			false,
		);
	expect(
		valid('graphql.query', { ...args, session: { 'x-hasura-a': 'x\r\ny: z' } }),
	).toBe(false);
});

it('writes types the way a query does', async () => {
	const type = {
		kind: 'NON_NULL',
		ofType: {
			kind: 'LIST',
			ofType: { kind: 'NON_NULL', ofType: { kind: 'OBJECT', name: 'article' } },
		},
	};
	const fields = [
		{
			name: 'article',
			type,
			args: [{ name: 'limit', type: { kind: 'SCALAR', name: 'Int' } }],
		},
		{ name: 'author', type, args: [] },
	];
	serve({
		'/v1/graphql': {
			data: {
				__schema: { type: { fields } },
				__type: {
					name: 'a',
					kind: 'ENUM',
					fields: null,
					enumValues: [{ name: 'asc' }],
				},
			},
		},
	});
	expect(
		await run('graphql.listFields', { kind: 'query', search: 'ARTIC' }),
	).toEqual({
		fields: [
			{
				name: 'article',
				type: '[article!]!',
				description: undefined,
				arguments: { limit: 'Int' },
			},
		],
		total: 1,
	});
	expect(
		await run('graphql.listFields', { kind: 'query', limit: 1, offset: 1 }),
	).toMatchObject({ fields: [{ name: 'author' }], total: 2 });
	expect(await run('graphql.getType', { name: 'a' })).toEqual({
		name: 'a',
		kind: 'ENUM',
		fields: undefined,
		values: ['asc'],
	});
	serve({
		'/v1/graphql': { data: { __schema: { type: null }, __type: null } },
	});
	expect(await run('graphql.listFields', { kind: 'mutation' })).toEqual({
		fields: [],
		total: 0,
	});
	expect(await says('graphql.getType', { name: 'a' })).toContain(
		'no such type',
	);
});

it('shows a table with what is set up for it', async () => {
	serve();
	expect(await run('tables.get', { table: T })).toEqual({
		...T,
		tracked: true,
		type: 'table',
		columns: [
			{ name: 'id', type: 'integer' },
			{ name: 'title', type: 'text' },
		],
		primary_key: ['id'],
		foreign_keys: [
			{
				columns: { editor_id: 'id' },
				to: { schema: 'public', name: 'person' },
			},
		],
		relationships: [
			{ name: 'author', kind: 'object', foreign_key: 'author_id' },
			{
				name: 'editor',
				kind: 'object',
				to: { schema: 'public', name: 'person' },
				columns: { editor_id: 'id' },
			},
			{
				name: 'notes',
				kind: 'array',
				foreign_key: {
					table: { schema: 'shop', name: 'note' },
					column: 'article_id',
				},
			},
		],
		permissions: [
			{
				role: 'editor',
				action: 'select',
				columns: ['id'],
				filter: {},
				limit: 5,
				computed_fields: [],
			},
			{
				role: 'odd',
				action: 'select',
				columns: ['id'],
				filter: {},
				query_root_fields: ['select'],
			},
			{
				role: 'closed',
				action: 'select',
				columns: ['id'],
				filter: {},
				query_root_fields: [],
			},
			{
				role: 'sums',
				action: 'select',
				comment: 'Shown on the site',
				columns: ['id'],
				filter: {},
				allow_aggregations: true,
			},
			{
				role: 'editor',
				action: 'insert',
				columns: ['title'],
				check: { id: 5 },
				set: { author_id: 'X-Hasura-User-Id' },
				backend_only: false,
			},
			{
				role: 'editor',
				action: 'update',
				columns: ['title'],
				filter: {},
				check: { id: 5 },
				set: {},
			},
			{
				role: 'free',
				action: 'update',
				columns: ['title'],
				filter: {},
				check: null,
				set: {},
			},
		],
		event_triggers: ['changed', 'env'],
		computed_fields: [],
	});
	expect(await run('tables.list', { tracked: true })).toEqual({
		tables: [
			{ ...T, tracked: true },
			{ schema: 'public', name: 'logbook', tracked: true },
		],
	});
	serve({ pg_get_table_info: { columns: [], primary_key: null } });
	expect(await says('tables.get', { table: 'nope' })).toContain(
		'no such table',
	);
});

it.each([
	[
		{ action: 'select', rows: 'all', columns: 'all', maxRows: 5 },
		{ columns: '*', filter: {}, limit: 5, allow_aggregations: false },
	],
	[
		{
			action: 'insert',
			rows: { id: 5 },
			columns: ['id'],
			preset: { a: 'X-Hasura-User-Id' },
		},
		{ columns: ['id'], check: { id: 5 }, set: { a: 'X-Hasura-User-Id' } },
	],
	[
		{ action: 'update', rows: { id: 5 }, columns: ['id'], after: { id: 6 } },
		{ columns: ['id'], filter: { id: 5 }, check: { id: 6 } },
	],
	[
		{ action: 'update', rows: 'all', columns: ['id'] },
		{ columns: ['id'], filter: {}, check: null },
	],
	[{ action: 'delete', rows: { id: 5 } }, { filter: { id: 5 } }],
] as const)('gives the permission %j', async (args, permission) => {
	serve();
	expect(
		await run('permissions.set', { table: T, role: 'writer', ...args }),
	).toEqual({ done: true, replaced: false });
	expect(changes()).toEqual([
		{
			type: `pg_create_${args.action}_permission`,
			args: { source: 'default', table: T, role: 'writer', permission },
			resource_version: 7,
		},
	]);
});

it.each([
	[{ action: 'delete', columns: ['id'] }, 'columns does not go with delete'],
	[
		{ action: 'select', columns: ['id'], preset: { a: 1 } },
		'preset does not go with select',
	],
	[
		{ action: 'insert', columns: ['id'], after: { a: 1 } },
		'after does not go with insert',
	],
	[
		{ action: 'update', columns: ['id'], maxRows: 1 },
		'maxRows does not go with update',
	],
	[
		{ action: 'insert', columns: ['id'], aggregates: true },
		'aggregates does not go with insert',
	],
	[{ action: 'select' }, 'give the columns, or all'],
	[
		{ action: 'select', columns: 'all', role: 'editor' },
		'has this permission already',
	],
	[
		{ action: 'select', columns: 'all', role: 'odd', replace: true },
		'would be lost, query_root_fields',
	],
	[
		{ action: 'select', columns: 'all', role: 'closed', replace: true },
		'would be lost, query_root_fields',
	],
	[
		{ action: 'select', columns: 'all', role: 'editor', replace: true },
		'give maxRows, or null for none. The permission has one that would be gone, and tables.get shows it.',
	],
	[
		{ action: 'select', columns: 'all', role: 'sums', replace: true },
		'give aggregates, or false. The permission has one',
	],
	[
		{ action: 'insert', columns: 'all', role: 'editor', replace: true },
		'give preset, or null for none. The permission has one that would be gone, and tables.get shows it.',
	],
	[
		{
			action: 'update',
			columns: 'all',
			role: 'editor',
			replace: true,
			preset: { a: 1 },
		},
		'give after, or null for none. The permission has one that would be gone, and tables.get shows it.',
	],
	[
		{ action: 'select', columns: 'all', table: 'nope' },
		'does not offer this table',
	],
] as const)('gives no permission for %j', async (args, why) => {
	serve();
	expect(
		await says('permissions.set', {
			table: T,
			role: 'writer',
			rows: 'all',
			...args,
		}),
	).toContain(why);
	expect(changes()).toEqual([]);
});

it.each([
	[
		{ role: 'editor', action: 'select', columns: ['id'], maxRows: null },
		{ columns: ['id'], filter: {}, allow_aggregations: false },
	],
	[
		{ role: 'sums', action: 'select', columns: ['id'], aggregates: true },
		{ columns: ['id'], filter: {}, allow_aggregations: true },
	],
	[
		{ role: 'editor', action: 'insert', columns: ['id'], preset: null },
		{ columns: ['id'], check: {} },
	],
	[
		{ role: 'editor', action: 'update', columns: ['id'], after: null },
		{ columns: ['id'], filter: {}, check: null },
	],
	[
		{ role: 'free', action: 'update', columns: ['id'] },
		{ columns: ['id'], filter: {}, check: null },
	],
] as const)(
	'replaces the permission in one step: %j',
	async (args, permission) => {
		serve();
		const { role, action } = args;
		expect(
			await run('permissions.set', {
				table: T,
				rows: 'all',
				replace: true,
				...args,
			}),
		).toEqual({ done: true, replaced: true });
		const whose = { source: 'default', table: T, role };
		expect(changes()).toEqual([
			{
				type: 'bulk',
				resource_version: 7,
				args: [
					{ type: `pg_drop_${action}_permission`, args: whose },
					{
						type: `pg_create_${action}_permission`,
						args: {
							...whose,
							permission,
							...(role === 'sums' && { comment: 'Shown on the site' }),
						},
					},
				],
			},
		]);
	},
);

it('takes a replaced permission for done only when both steps are', async () => {
	const args = {
		table: T,
		role: 'free',
		action: 'update',
		rows: 'all',
		columns: ['id'],
		replace: true,
	};
	const good = { message: 'success' };
	for (const bulk of [
		false,
		'Failed',
		{ message: 'Not saved' },
		[],
		[good],
		[good, { message: 'failed' }],
		[good, []],
	]) {
		serve({ bulk });
		expect(await says('permissions.set', args)).toMatch(
			/Check the outcome before retrying\.$/,
		);
	}
	serve({
		bulk: refused(
			'conflict',
			'metadata resource version referenced (7) did not match current version',
			{},
			409,
		),
	});
	const error = await failure(run('permissions.set', args));
	expect(error).toMatchObject({ status: 409 });
	expect(error.message).toContain(
		'somebody changed the setup of Hasura just now, so nothing changed here',
	);
	serve();
	expect(
		await says('permissions.delete', {
			table: T,
			role: 'editor',
			action: 'delete',
		}),
	).toContain('no such permission');
	serve({ export_metadata: () => json({ metadata: {} }) });
	expect(await says('permissions.set', args)).toContain('could not be read');
});

it('offers no function that can change data as a query', async () => {
	const args = {
		function: { schema: 'shop', name: "odd's" },
		exposedAs: 'query',
	};
	serve({ run_sql: { result: [['proname'], ["odd's"]] } });
	expect(await says('functions.track', args)).toContain(
		'the database marks this function as VOLATILE',
	);
	expect(changes().map(({ type }) => type)).toEqual(['run_sql']);
	expect(changes()[0]!.args).toMatchObject({
		read_only: true,
		sql: expect.stringContaining(
			"n.nspname = E'shop' and p.proname = E'odd''s'",
		),
	});
	serve({ run_sql: { result: null } });
	expect(await says('functions.track', args)).toContain(
		'could not be looked up',
	);
	serve({ run_sql: { result: [['proname']] } });
	expect(await run('functions.track', args)).toEqual({ done: true });
	serve({ run_sql: new Response('', { status: 500 }) });
	expect(
		await run('functions.track', { ...args, exposedAs: 'mutation' }),
	).toEqual({ done: true });
	expect(await run('functions.track', { function: 'a' })).toEqual({
		done: true,
	});
});

it('shows no keys of services', async () => {
	serve({
		get_cron_triggers: {
			cron_triggers: [
				{ name: 'a', webhook: secret, schedule: '* * * * *', headers: keys },
			],
		},
		get_scheduled_events: {
			count: 1,
			events: [
				{
					id: 'a',
					webhook_conf: secret,
					header_conf: keys,
					status: 'scheduled',
				},
			],
		},
	});
	const headers = [
		{ name: 'X-Env', value_from_env: 'KEY' },
		{ name: 'X-Plain' },
	];
	expect(await run('eventTriggers.list', {})).toEqual({
		eventTriggers: [
			{
				name: 'changed',
				table: T,
				webhook: 'https://hooks.example.org/…',
				on: ['insert', 'update (title)', 'manual'],
				headers,
				retry_conf: { num_retries: 1 },
			},
			{
				name: 'env',
				table: T,
				webhook_from_env: 'HOOK',
				on: ['update (all)', 'delete'],
				headers: [],
			},
		],
	});
	for (const [id, args, place] of [
		['remoteSchemas.list', {}, 'https://hooks.example.org/…'],
		['actions.list', {}, '{{HOOK}}/…'],
		['cronTriggers.list', {}, 'https://hooks.example.org/…'],
		[
			'scheduledEvents.list',
			{ type: 'one_off' },
			'https://hooks.example.org/…',
		],
		['sources.list', {}, 'postgres'],
		['metadata.listProblems', {}, 'cannot reach [address] now'],
	] as const) {
		const said = JSON.stringify(await run(id, args));
		expect(said).toContain(place);
		expect(said).not.toMatch(HIDDEN);
	}
});

const usual = [
	{ name: 'Content-Type', value: 'application/json' },
	{ name: 'User-Agent', value: 'hasura-graphql-engine/v2.51.10' },
];
/** The trigger or call behind an event, as the setup of Hasura has it. */
const made = (about: object) => ({
	webhook: 'https://hooks.example.org/orders/new',
	headers: [],
	...about,
});
/** Attempts of an event trigger, of a cron trigger and of one planned call, all with the same answer. */
async function attempts(
	response: object,
	{
		headers = usual as object[] | null,
		trigger = made({}) as object | null,
	} = {},
) {
	const invocation = {
		id: 'b',
		event_id: NO,
		http_status: 401,
		status: 401,
		request: { headers, payload: { name: 'one' } },
		response,
	};
	const setup = {
		version: 3,
		sources: [
			{
				name: 'default',
				kind: 'postgres',
				tables: [
					{
						table: T,
						event_triggers: [
							{ name: 'other', ...made({}) },
							...(trigger ? [{ name: 'one', ...trigger }] : []),
						],
					},
				],
			},
		],
	};
	serve({
		export_metadata: setup,
		pg_get_event_by_id: {
			event: { id: NO, trigger_name: 'one' },
			invocations: [invocation],
		},
		get_scheduled_event_invocations: { invocations: [invocation] },
		get_cron_triggers: {
			cron_triggers: [
				{ name: 'other', ...made({}) },
				...(trigger ? [{ name: 'one', ...trigger }] : []),
			],
		},
		get_scheduled_events: {
			events: trigger
				? [
						{
							id: NO,
							...trigger,
							webhook: undefined,
							webhook_conf: Object(trigger).webhook,
						},
					]
				: [],
		},
	});
	const found = [
		await run('eventTriggers.getEvent', { eventId: NO }),
		await run('scheduledEvents.listAttempts', { type: 'cron', trigger: 'one' }),
		await run('scheduledEvents.listAttempts', { type: 'one_off' }),
	];
	const [first, ...others] = found.map((one) => {
		const { id: _, event_id: __, ...rest } = Object(one).attempts[0];
		return rest;
	});
	for (const other of others) expect(other).toEqual(first);
	return first;
}
const answer = (body: unknown) => ({
	type: 'webhook_response',
	data: { body, headers: keys, status: 401 },
});

it.each([
	['{"error":"title is missing"}', '{"error":"title is missing"}'],
	['', undefined],
	['x'.repeat(5000), 'x'.repeat(2000)],
	[
		'see https://a.example/key-in-link, or /key-in-other for a/b',
		'see [address] or [address] for a/b',
	],
	[{ ok: true }, '{"ok":true}'],
])(
	'shows what a service answered when no key was sent: %.40j',
	async (body, response) => {
		expect(await attempts(answer(body))).toEqual({
			status: 401,
			response,
			response_length: typeof body === 'string' ? body.length : 11,
		});
	},
);

it.each([
	[
		'a header from a variable',
		{ headers: [...usual, { name: 'Content-Token', value_from_env: 'KEY' }] },
	],
	[
		'a usual header from a variable',
		{ headers: [{ name: 'User-Agent', value_from_env: 'KEY' }] },
	],
	[
		'a variable inside a header',
		{ headers: [...usual, { name: 'Accept', value: 'a {{KEY}}' }] },
	],
	[
		'a header that sounds usual',
		{ headers: [...usual, { name: 'Content-Token', value: 'x' }] },
	],
	[
		'another header that sounds usual',
		{ headers: [...usual, { name: 'Accept-Key', value: 'x' }] },
	],
	['headers that are not known', { headers: null }],
	['an address from a variable', { trigger: { webhook_from_env: 'HOOK' } }],
	[
		'a variable inside the address',
		{ trigger: made({ webhook: 'https://hooks.example.org/{{KEY}}' }) },
	],
	[
		'a query',
		{ trigger: made({ webhook: 'https://hooks.example.org/orders?pin=12' }) },
	],
	[
		'a password in the address',
		{ trigger: made({ webhook: 'https://a:b@hooks.example.org/orders' }) },
	],
	[
		'a call that is changed on the way',
		{ trigger: made({ request_transform: { version: 2 } }) },
	],
	['a trigger that is gone', { trigger: null }],
	['an address nobody can read', { trigger: made({ webhook: 'x' }) }],
	[
		'a word of the path',
		{ trigger: made({ webhook: 'https://hooks.example.org/a/key-IN-body' }) },
	],
	[
		'a word of the path in other letters',
		{
			trigger: made({
				webhook: 'https://hooks.example.org/bot:key%2Din%2Dbody',
			}),
		},
	],
])('gives only the length of an answer after %s', async (_, sent) => {
	expect(await attempts(answer('wrong token key-in-body'), sent)).toEqual({
		status: 401,
		response: undefined,
		response_length: 23,
	});
});

it.each([
	[
		'Connection failure: getAddrInfo, host name: "x"',
		'Connection failure: getAddrInfo, host name: "x"',
	],
	['Response timeout', 'Response timeout'],
	['Invalid request header: "key-in-header"', 'Invalid request header'],
])('says why a service could not be asked: %s', async (message, response) => {
	const dead = JSON.stringify({
		type: 'http_exception',
		message,
		request: {
			path: '/key-in-path',
			requestHeaders: { 'X-Plain': 'key-in-header' },
		},
	});
	expect(
		await attempts(
			{ type: 'client_error', data: { message: dead } },
			{ headers: keys },
		),
	).toEqual({ status: 401, response });
	// A service can write the same into its answer.
	expect(await attempts(answer(dead), { headers: keys })).toEqual({
		status: 401,
		response_length: dead.length,
	});
	expect(
		await attempts({ data: { message: 'other words' } }, { headers: keys }),
	).toEqual({ status: 401, response_length: 11 });
});

it('shows an event without the session behind it', async () => {
	serve({
		pg_get_event_by_id: {
			event: {
				id: 'a',
				payload: {
					op: 'INSERT',
					data: { new: { id: 5 } },
					session_variables: { a: 'key-in-session' },
				},
			},
			invocations: [],
		},
	});
	expect(await run('eventTriggers.getEvent', { eventId: NO })).toEqual({
		event: { id: 'a', operation: 'INSERT', data: { new: { id: 5 } } },
		attempts: [],
	});
});

it('looks for the planned call behind an attempt, and only where it can show something', async () => {
	const page = Array.from({ length: 1000 }, (_, i) => ({ id: String(i) }));
	const tries = [usual, keys].map((headers, i) => ({
		id: String(i),
		event_id: NO,
		request: { headers },
		response: answer('done'),
	}));
	const asked = () =>
		calls.filter(({ body }) => Object(body).type === 'get_scheduled_events')
			.length;
	serve({
		get_scheduled_event_invocations: { invocations: tries },
		get_scheduled_events: ({ offset }: { offset: number }) => ({
			events: offset ? [{ id: NO, webhook_conf: 'https://a.example' }] : page,
		}),
	});
	expect(
		await run('scheduledEvents.listAttempts', { type: 'one_off' }),
	).toMatchObject({
		attempts: [
			{ response: 'done', response_length: 4 },
			{ response: undefined, response_length: 4 },
		],
	});
	expect(asked()).toBe(2);
	serve({
		get_scheduled_event_invocations: { invocations: tries },
		get_scheduled_events: { events: page },
	});
	expect(
		await run('scheduledEvents.listAttempts', { type: 'one_off' }),
	).toMatchObject({ attempts: [{ response: undefined }, {}] });
	expect(asked()).toBe(12);
	serve({ get_scheduled_event_invocations: { invocations: tries.slice(1) } });
	await run('scheduledEvents.listAttempts', { type: 'one_off' });
	expect(asked()).toBe(12);
});

it.each([
	['tables.track', { tables: ['a'] }],
	['tables.untrack', { table: T }],
	[
		'relationships.create',
		{ table: T, kind: 'array', name: 'a', to: T, columns: { id: 'id' } },
	],
	['relationships.rename', { table: T, name: 'author', newName: 'writer' }],
	['relationships.delete', { table: T, name: 'author' }],
	['permissions.delete', { table: T, role: 'editor', action: 'select' }],
	[
		'permissions.set',
		{
			table: T,
			role: 'writer',
			action: 'select',
			rows: 'all',
			columns: ['id'],
		},
	],
	['functions.track', { function: 'a' }],
	['functions.untrack', { function: 'plain' }],
	['metadata.dropProblems', { names: ['x'] }],
])('changes the setup with %s only as it was seen', async (id, args) => {
	serve();
	await run(id as 'tables.track', args as never);
	expect(changes().map((one) => Object(one).resource_version)).toEqual([7]);
});

it('sets up calls with everything Hasura needs', async () => {
	serve({ get_cron_triggers: { cron_triggers: [{ name: 'there' }] } });
	const headers = [
		{ name: 'A', value: 'x' },
		{ name: 'B', env: 'KEY' },
	];
	await run('eventTriggers.create', {
		name: 'a',
		table: T,
		webhook: secret,
		insert: true,
		update: ['title'],
		headers,
		retries: 2,
		timeoutSeconds: 5,
	});
	expect(changes().at(-1)).toEqual({
		type: 'pg_create_event_trigger',
		args: {
			source: 'default',
			name: 'a',
			table: T,
			webhook: secret,
			replace: false,
			enable_manual: false,
			insert: { columns: '*' },
			update: { columns: ['title'] },
			headers: [
				{ name: 'A', value: 'x' },
				{ name: 'B', value_from_env: 'KEY' },
			],
			retry_conf: { num_retries: 2, interval_sec: 10, timeout_sec: 5 },
		},
	});
	await run('cronTriggers.create', {
		name: 'a',
		webhook: secret,
		schedule: '0 3 * * 1',
	});
	expect(changes().at(-1)!.args).toEqual({
		name: 'a',
		webhook: secret,
		schedule: '0 3 * * 1',
		include_in_metadata: true,
		headers: [],
		retry_conf: {
			num_retries: 0,
			retry_interval_seconds: 10,
			timeout_seconds: 60,
			tolerance_seconds: 21600,
		},
	});
	const before = changes().length;
	expect(
		await says('cronTriggers.create', {
			name: 'there',
			webhook: secret,
			schedule: '0 3 * * 1',
		}),
	).toContain('with this name already');
	expect(
		await says('scheduledEvents.create', {
			webhook: secret,
			at: '2020-01-01T00:00:00Z',
		}),
	).toContain('this time has passed');
	expect(changes()).toHaveLength(before);
	for (const bad of [
		[{ name: 'A' }],
		[{ name: 'A', value: 'x', env: 'B' }],
		[{ name: 'A b', value: 'x' }],
		[{ name: 'A', value: 'x\ny' }],
	])
		expect(
			valid('scheduledEvents.create', {
				webhook: secret,
				at: '2030-01-01T00:00:00Z',
				headers: bad,
			}),
		).toBe(false);
	const takes = (webhook: string, env = 'KEY') =>
		valid('scheduledEvents.create', {
			webhook,
			at: '2030-01-01T00:00:00Z',
			headers: [{ name: 'A', env }],
		});
	for (const webhook of [
		'ftp://x',
		'x',
		'{{a b}}/x',
		'https://a b',
		'https://',
		'https://a.example/{{HASURA_GRAPHQL_ADMIN_SECRET}}',
		'{{PG_DATABASE_URL}}',
		'https://a.example/?a={{hasura_graphql_jwt_secret}}',
		'http://169.254.169.254/latest',
		'http://2852039166/x',
		'http://0xa9.0xfe.0xa9.0xfe',
		'http://[::ffff:169.254.169.254]/x',
		'http://[fe80::1]/',
		'http://[fd00:ec2::254]/',
		'http://metadata.google.internal/x',
		'http://METADATA.google.internal./x',
		'http://169.254.169.254/{{A}}',
		'{{A}}@169.254.169.254/x',
		'{{A}}169.254.169.254/x',
		'{{A}}://169.254.169.254',
		'{{A}}:80@169.254.169.254/x',
		'{{A}}{{B}}',
		'http://{{A}}@169.254.169.254/x',
	])
		expect([webhook, takes(webhook)]).toEqual([webhook, false]);
	for (const webhook of [
		'https://a.example/database_url',
		'https://a.example/HASURA_GRAPHQL_?a={{KEY}}',
		'http://hook:8080/x',
		'http://10.0.0.5/x',
		'https://a.example/{{KEY}}',
		'https://{{HOST}}/x',
		'{{BACKEND}}/x',
		'{{BACKEND}}',
		'{{BACKEND}}:8080/x',
		'{{BACKEND}}?a=b@c',
		'https://metadata.example.org',
	])
		expect([webhook, takes(webhook)]).toEqual([webhook, true]);
	for (const env of [
		'HASURA_GRAPHQL_ADMIN_SECRET',
		'PG_DATABASE_URL',
		'DATABASE_URL',
	])
		expect(takes(secret, env)).toBe(false);
	const fills = (value: string) =>
		valid('scheduledEvents.create', {
			webhook: secret,
			at: '2030-01-01T00:00:00Z',
			headers: [{ name: 'A', value }],
		});
	for (const value of [
		'{{HASURA_GRAPHQL_ADMIN_SECRET}}',
		'Bearer {{ PG_DATABASE_URL }}',
		'{{KEY}}{{hasura_graphql_jwt_secret}}',
	])
		expect([value, fills(value)]).toEqual([value, false]);
	for (const value of ['{{KEY}}', 'Bearer {{KEY}}', 'about DATABASE_URL'])
		expect([value, fills(value)]).toEqual([value, true]);
});

it('deletes a planned call only when it is there', async () => {
	const page = Array.from({ length: 1000 }, (_, i) => ({ id: String(i) }));
	serve({
		get_scheduled_events: ({ offset }: { offset: number }) => ({
			events: offset === 0 ? page : [{ id: NO }],
		}),
	});
	expect(
		await run('scheduledEvents.delete', { type: 'one_off', eventId: NO }),
	).toEqual({ deleted: true });
	expect(changes()).toEqual([
		{ type: 'delete_scheduled_event', args: { type: 'one_off', event_id: NO } },
	]);
	serve({
		get_scheduled_events: ({ offset }: { offset: number }) => ({
			events: offset < 12_000 ? page : [{ id: NO }],
		}),
	});
	expect(
		await run('scheduledEvents.delete', { type: 'one_off', eventId: NO }),
	).toEqual({ deleted: true });
	for (const [events, words] of [
		[[], 'no planned call has this id'],
		[page, 'too many planned calls'],
		[undefined, 'could not be read'],
	] as const) {
		serve({ get_scheduled_events: { events } });
		expect(
			await says('scheduledEvents.delete', { type: 'one_off', eventId: NO }),
		).toContain(words);
	}
	expect(changes()).toHaveLength(2);
});

it('removes only the problems that were seen', async () => {
	serve();
	for (const names of [['y'], ['x', 'x'], ['x', 'y']])
		expect(await says('metadata.dropProblems', { names })).toContain(
			'shows others now, so nothing was removed',
		);
	expect(changes()).toEqual([]);
	expect(await run('metadata.dropProblems', { names: ['x'] })).toMatchObject({
		removed: [{ name: 'x' }],
	});
	expect(changes()).toEqual([
		{ type: 'drop_inconsistent_metadata', args: {}, resource_version: 7 },
	]);
});

it.each([
	['source', 'is a whole database'],
	['data_connector_agent', 'is a whole database'],
	[
		'remote_schema',
		'is a whole GraphQL service, which may only be out of reach for now. remoteSchemas.delete',
	],
])('does not remove a whole %s with the problems', async (type, words) => {
	serve({
		get_inconsistent_metadata: {
			is_consistent: false,
			inconsistent_objects: [
				{ type: 'table', name: 'x' },
				{ type, name: 'y' },
			],
		},
	});
	expect(await says('metadata.dropProblems', { names: ['x', 'y'] })).toContain(
		`y ${words}`,
	);
	expect(changes()).toEqual([]);
});

it.each([
	[
		refused(
			'constraint-violation',
			'Uniqueness violation. duplicate key value violates unique constraint "article_title_key"',
		),
		'another row has this value already. Check article_title_key.',
	],
	[
		refused(
			'constraint-violation',
			'Not-NULL violation. null value in column "title" of relation "article"',
		),
		'a column that needs a value has none. Check title, article.',
	],
	[
		refused('postgres-error', 'query execution failed', {
			internal: {
				error: {
					message: 'column "nope" does not exist',
					status_code: '42703',
				},
			},
		}),
		'there is no such column. Check nope.',
	],
	[
		refused('postgres-error', 'query execution failed', {
			internal: { error: { message: 'private', status_code: '25006' } },
		}),
		'Postgres refuses changes here',
	],
	[
		refused('not-exists', 'table "shop.x" does not exist'),
		'See tables.list and tables.get. Check shop.x.',
	],
	[
		refused('invalid-configuration', 'all tables failed to track', {
			internal: [{ message: 'view/table already tracked: "a"' }],
		}),
		'Hasura offers this already',
	],
	[
		refused(
			'access-denied',
			'invalid "x-hasura-admin-secret"/"x-hasura-access-key"',
			{},
			401,
		),
		'(401 access-denied): the credentials were not accepted. Check the admin secret',
	],
	[
		json({
			errors: [
				{
					message: "field 'nope' not found in type: 'query_root'",
					extensions: { code: 'validation-failed' },
				},
			],
		}),
		'See graphql.listFields and graphql.getType. Check nope, query_root.',
	],
	[
		new Response('<html>private</html>', { status: 502 }),
		'the server had a fault',
	],
])('says what %p means', async (answer, words) => {
	serve({ select: answer });
	const said = await says('rows.list', { table: T });
	expect(said).toContain(words);
	expect(said).not.toMatch(/private|vendor|duplicate/);
});

it('takes no odd answer for a done change', async () => {
	for (const odd of [{ message: 'failed' }, [1], 'x', false]) {
		serve({ pg_track_tables: odd });
		expect(await says('tables.track', { tables: [T] })).toMatch(
			/Check the outcome before retrying\.$/,
		);
	}
	serve({ pg_track_tables: {} });
	expect(await run('tables.track', { tables: [T, 'a'] })).toEqual({
		done: true,
	});
	expect(changes().at(-1)!.args).toEqual({
		allow_warnings: false,
		tables: [
			{ source: 'default', table: T },
			{ source: 'default', table: { schema: 'public', name: 'a' } },
		],
	});
});

it('shows every attempt to deliver', async () => {
	const tries = (count: number, from: number) =>
		Array.from({ length: count }, (_, i) => ({
			id: String(from + i),
			http_status: 500,
		}));
	serve({
		pg_get_event_by_id: ({
			invocation_log_offset,
		}: {
			invocation_log_offset: number;
		}) => ({
			event: { id: NO },
			invocations: tries(
				invocation_log_offset < 200 ? 100 : 3,
				invocation_log_offset,
			),
		}),
	});
	const { attempts, more } = Object(
		await run('eventTriggers.getEvent', { eventId: NO }),
	);
	expect([attempts.length, more]).toEqual([203, undefined]);
	serve({
		pg_get_event_by_id: ({
			invocation_log_offset,
		}: {
			invocation_log_offset: number;
		}) => ({
			event: { id: NO },
			invocations: tries(
				100,
				invocation_log_offset && invocation_log_offset - 1,
			),
		}),
	});
	const all = Object(await run('eventTriggers.getEvent', { eventId: NO }));
	// One came in after the first page, so the last one of that page comes twice.
	expect([all.attempts.length, all.more]).toEqual([999, true]);
});

it('looks up who made a function', async () => {
	serve({
		run_sql: { result_type: 'TuplesOk', result: [['proname'], ['random']] },
	});
	expect(await says('sql.query', { sql: 'select public.random()' })).toContain(
		'random can have an effect',
	);
	expect(String(Object(calls.at(-1)!.body).args.sql)).toContain(
		"p.proname in (E'random')",
	);
	expect(changes()).toHaveLength(1);
});

it.each([
	['7', 7],
	['-0.25', -0.25],
	['1e3', 1000],
	['9007199254740991', 9007199254740991],
	['1234567.8901234567', 1234567.8901234567],
	['1234567.89012345678', '1234567.89012345678'],
	['9007199254740992', '9007199254740992'],
	['-9007199254740993', '-9007199254740993'],
	['1000000000000000100', '1000000000000000100'],
	['1e30', '1e30'],
	['-1E+30', '-1E+30'],
	['1e309', '1e309'],
	['1e-400', '1e-400'],
	['0e5', 0],
	['0.0000000000000001', 1e-16],
])('reads the number %s as it is', (text, value) => {
	expect(exactly(`{"a":[${text},"${text} 12345678901234567"]}`)).toEqual({
		a: [value, `${text} 12345678901234567`],
	});
	expect(exact(exactly(text))).toBe(true);
});
