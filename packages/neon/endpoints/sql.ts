import type { CorsairEndpoint } from 'corsair/core';
import { asRecord, logEventFromContext } from 'corsair/core';
import type { OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { z } from 'zod';
import { makeNeonRequest, NeonAPIError } from '../client';
import type { NeonContext } from '../index';
import { encodeNeonPathValue } from './operations';

/**
 * SQL on a Neon branch with nothing but the API key: the plugin asks Neon's
 * API for the branch's connection string, then sends the statement to Neon's
 * SQL-over-HTTP endpoint (the one @neondatabase/serverless uses). The
 * connection string carries the role's password: it is only ever a request
 * header here, never logged or returned.
 */

const target = {
	project_id: z.string().min(1).describe('The Neon project ID.'),
	branch_id: z
		.string()
		.min(1)
		.optional()
		.describe("The branch ID. Defaults to the project's default branch."),
	database_name: z
		.string()
		.min(1)
		.optional()
		.describe(
			'The database. Defaults to the branch\'s only database, or "neondb" when it has several.',
		),
	role_name: z
		.string()
		.min(1)
		.optional()
		.describe(
			"The Postgres role to connect as. Defaults to the database's owner.",
		),
};

// A SQL parameter is any JSON value (text, number, boolean, null, array or
// object for json columns); Postgres casts it to the column's type, so no
// narrower type is right for every statement.
const params = z
	.array(z.unknown())
	.max(1000)
	.optional()
	.describe('Values for $1, $2, … in the statement, in order.');

const maxRows = z
	.int()
	.min(1)
	.max(10_000)
	.optional()
	.describe(
		'Most rows to return (default 1000). rowCount is still the full count.',
	);

const isolationLevel = z
	.enum(['ReadUncommitted', 'ReadCommitted', 'RepeatableRead', 'Serializable'])
	.optional()
	.describe("The transaction's isolation level (default ReadCommitted).");

const FieldSchema = z.looseObject({
	name: z.string(),
	dataTypeID: z.number().optional(),
});

const ResultSchema = z.object({
	command: z.string().describe('SELECT, INSERT, UPDATE, CREATE …'),
	rowCount: z.number().nullable().describe('Rows returned or changed.'),
	// Column values are whatever Postgres returns for each column's type.
	rows: z.array(z.record(z.string(), z.unknown())),
	fields: z.array(FieldSchema).describe('Column names and Postgres type ids.'),
	truncated: z
		.boolean()
		.optional()
		.describe('true when rows were cut to max_rows.'),
});

const TargetOutput = z.object({
	branch_id: z.string(),
	database_name: z.string(),
	role_name: z.string(),
});

export const SqlQueryInputSchema = z.strictObject({
	...target,
	sql: z.string().min(1).describe('One SQL statement.'),
	params,
	max_rows: maxRows,
});
export const SqlRunInputSchema = SqlQueryInputSchema;
export const SqlQueryOutputSchema = ResultSchema.extend(TargetOutput.shape);

export const SqlTransactionInputSchema = z.strictObject({
	...target,
	statements: z
		.array(
			z.union([
				z.string().min(1),
				z.strictObject({ sql: z.string().min(1), params }),
			]),
		)
		.min(1)
		.max(100)
		.describe(
			'Statements run in order in one transaction: a SQL string, or { sql, params }. If one fails, none is applied.',
		),
	isolation_level: isolationLevel,
	read_only: z
		.boolean()
		.optional()
		.describe('Run as a read-only transaction: Postgres refuses any write.'),
	max_rows: maxRows,
});
export const SqlTransactionOutputSchema = TargetOutput.extend({
	results: z.array(ResultSchema),
});

export const SqlListTablesInputSchema = z.strictObject({
	...target,
	schema: z
		.string()
		.min(1)
		.optional()
		.describe(
			'Only this schema. Default: every schema except the system ones.',
		),
});
export const SqlListTablesOutputSchema = TargetOutput.extend({
	tables: z.array(
		z.object({
			schema: z.string(),
			name: z.string(),
			type: z
				.string()
				.describe(
					'table, view, materialized view, foreign table or partitioned table',
				),
			estimated_rows: z.number().nullable(),
			total_bytes: z.number().nullable(),
		}),
	),
});

export const SqlDescribeTableInputSchema = z.strictObject({
	...target,
	table: z.string().min(1).describe('The table or view name.'),
	schema: z.string().min(1).optional().describe('Its schema (default public).'),
});
export const SqlDescribeTableOutputSchema = TargetOutput.extend({
	schema: z.string(),
	table: z.string(),
	columns: z.array(
		z.object({
			name: z.string(),
			type: z.string(),
			nullable: z.boolean(),
			default: z.string().nullable(),
		}),
	),
	constraints: z.array(
		z.object({ name: z.string(), type: z.string(), definition: z.string() }),
	),
	indexes: z.array(z.object({ name: z.string(), definition: z.string() })),
});

export const SqlExplainInputSchema = z.strictObject({
	...target,
	sql: z.string().min(1).describe('The statement to explain.'),
	params,
	analyze: z
		.boolean()
		.optional()
		.describe(
			'Run the statement to get real timings (EXPLAIN ANALYZE). It runs in a read-only transaction, so only reads can be analyzed.',
		),
});
export const SqlExplainOutputSchema = TargetOutput.extend({
	// Postgres's plan tree: its shape depends on the plan nodes it chose.
	plan: z.unknown().describe("Postgres's plan as JSON (EXPLAIN FORMAT JSON)."),
});

export const SqlListSlowQueriesInputSchema = z.strictObject({
	...target,
	limit: z
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('How many queries (default 10).'),
	min_mean_ms: z
		.number()
		.min(0)
		.optional()
		.describe('Only queries whose mean time is at least this (default 0).'),
});
export const SqlListSlowQueriesOutputSchema = TargetOutput.extend({
	// pg_stat_statements rows: query text, counts and timings per statement.
	queries: z.array(z.record(z.string(), z.unknown())),
});

type Target = {
	project_id: string;
	branch_id?: string;
	database_name?: string;
	role_name?: string;
};
type ResolvedTarget = {
	branch_id: string;
	database_name: string;
	role_name: string;
	uri: string;
};
type SqlResult = z.infer<typeof ResultSchema>;

/** One statement as Neon's /sql takes it; params as in `params` above. */
type Statement = { query: string; params: unknown[] };

/** Neon's /sql answer for one statement. */
const RawResultSchema = z.looseObject({
	command: z.string().optional(),
	rowCount: z.number().nullable().optional(),
	// Column values are whatever Postgres returns for each column's type.
	rows: z.array(z.record(z.string(), z.unknown())).optional(),
	fields: z.array(FieldSchema).optional(),
});
/** Neon's /sql answer for a batch (`queries`): one result per statement. */
const RawBatchSchema = z.looseObject({ results: z.array(RawResultSchema) });

const CACHE_MS = 5 * 60 * 1000;
const CACHE_MAX = 100;
const connectionCache = new Map<
	string,
	{ at: number; value: ResolvedTarget }
>();

/** Drop expired lookups, then the oldest past CACHE_MAX: each holds a password. */
function pruneCache(now: number) {
	for (const [key, entry] of connectionCache) {
		if (now - entry.at >= CACHE_MS) connectionCache.delete(key);
	}
	while (connectionCache.size > CACHE_MAX) {
		const oldest = connectionCache.keys().next().value;
		if (oldest === undefined) break;
		connectionCache.delete(oldest);
	}
}

/** Cache key without the API key itself: a hash of it plus the ids asked for. */
async function cacheKey(apiKey: string, input: Target): Promise<string> {
	const digest = await crypto.subtle.digest(
		'SHA-256',
		new TextEncoder().encode(apiKey),
	);
	const hash = Array.from(new Uint8Array(digest), (b) =>
		b.toString(16).padStart(2, '0'),
	).join('');
	// JSON keeps each field's boundary: names may contain any character.
	return JSON.stringify([
		hash,
		input.project_id,
		input.branch_id ?? null,
		input.database_name ?? null,
		input.role_name ?? null,
	]);
}

function path(...parts: [name: string, value: string][]) {
	return parts.map(([name, value]) => encodeNeonPathValue(name, value));
}

async function resolveTarget(
	ctx: NeonContext,
	input: Target,
): Promise<ResolvedTarget> {
	const [project] = path(['project_id', input.project_id]);
	let branchId = input.branch_id;
	if (!branchId) {
		// Branches come newest-updated first, a page at a time: follow the
		// cursor until the default one turns up.
		let cursor: string | undefined;
		for (let page = 0; page < 50 && !branchId; page++) {
			const answer = await makeNeonRequest<{
				branches: { id: string; default?: boolean }[];
				pagination?: { next?: string };
			}>(`/projects/${project}/branches`, ctx.key, {
				query: { limit: 100, ...(cursor ? { cursor } : {}) },
			});
			branchId = answer.branches.find((branch) => branch.default)?.id;
			cursor = answer.pagination?.next;
			if (!cursor || answer.branches.length === 0) break;
		}
		if (!branchId)
			throw new Error(
				'This Neon project has no default branch: pass branch_id.',
			);
	}
	const [branch] = path(['branch_id', branchId]);
	let database = input.database_name;
	let role = input.role_name;
	if (!database || !role) {
		const { databases } = await makeNeonRequest<{
			databases: { name: string; owner_name: string }[];
		}>(`/projects/${project}/branches/${branch}/databases`, ctx.key);
		const chosen = database
			? databases.find((candidate) => candidate.name === database)
			: databases.length === 1
				? databases[0]
				: databases.find((candidate) => candidate.name === 'neondb');
		if (!chosen) {
			const names = databases.map((candidate) => candidate.name).join(', ');
			throw new Error(
				database
					? `No database "${database}" on branch ${branchId} (it has: ${names || 'none'}).`
					: `Branch ${branchId} has several databases (${names}): pass database_name.`,
			);
		}
		database = chosen.name;
		role = role ?? chosen.owner_name;
	}
	const { uri } = await makeNeonRequest<{ uri: string }>(
		`/projects/${project}/connection_uri`,
		ctx.key,
		{
			query: {
				branch_id: branchId,
				database_name: database,
				role_name: role,
				pooled: false,
			},
		},
	);
	return { branch_id: branchId, database_name: database, role_name: role, uri };
}

async function connection(
	ctx: NeonContext,
	input: Target,
	fresh = false,
): Promise<ResolvedTarget> {
	const key = await cacheKey(ctx.key, input);
	pruneCache(Date.now());
	const cached = connectionCache.get(key);
	if (!fresh && cached) return cached.value;
	const value = await resolveTarget(ctx, input);
	connectionCache.delete(key);
	connectionCache.set(key, { at: Date.now(), value });
	pruneCache(Date.now());
	return value;
}

/** Neon's SQL-over-HTTP host for a connection string's host: ep-x.region… -> api.region… */
export function sqlEndpoint(uri: string): string {
	const host = new URL(uri).hostname;
	return `https://${host.replace(/^[^.]+\./, 'api.')}`;
}

type BatchOptions = {
	isolation_level?: string;
	read_only?: boolean;
};

// `body` is one statement or a batch; the answer is `unknown` until the
// caller checks it against RawResultSchema or RawBatchSchema.
async function postSql(
	uri: string,
	body: unknown,
	batch?: BatchOptions,
): Promise<unknown> {
	const config: OpenAPIConfig = {
		BASE: sqlEndpoint(uri),
		VERSION: '1',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Accept: 'application/json',
			'Neon-Connection-String': uri,
			...(batch?.isolation_level
				? { 'Neon-Batch-Isolation-Level': batch.isolation_level }
				: {}),
			...(batch?.read_only !== undefined
				? { 'Neon-Batch-Read-Only': String(batch.read_only) }
				: {}),
		},
	};
	try {
		return await request<unknown>(config, {
			method: 'POST',
			url: '/sql',
			body,
			mediaType: 'application/json',
		});
	} catch (error) {
		if (error instanceof ApiError) {
			// Rebuilt so the request (whose config held the connection string)
			// isn't carried along; status, Retry-After and Postgres's SQLSTATE
			// stay. core's message carries Postgres's reason (syntax error,
			// missing table …) with email addresses and key-shaped values
			// redacted; the raw body's message is not used, since a value in it
			// (a failed cast) can be personal data.
			const code = asRecord(error.body)?.code;
			throw new NeonAPIError(
				`Neon SQL error: ${error.message}`,
				error.status,
				typeof code === 'string' ? code : undefined,
				error.retryAfter,
			);
		}
		throw error;
	}
}

/** A stale password (the role's was reset) answers SQLSTATE 28P01; resolve once more. */
function isStaleConnection(error: unknown): boolean {
	if (!(error instanceof NeonAPIError)) return false;
	// Neon's proxy can reject a reset password without a SQLSTATE.
	return (
		error.code === '28P01' ||
		(!error.code &&
			/password authentication failed for user/i.test(error.message))
	);
}

async function withConnection<T>(
	ctx: NeonContext,
	input: Target,
	run: (uri: string) => Promise<T>,
): Promise<{ target: ResolvedTarget; result: T }> {
	let target = await connection(ctx, input);
	try {
		try {
			return { target, result: await run(target.uri) };
		} catch (error) {
			if (!isStaleConnection(error)) throw error;
			target = await connection(ctx, input, true);
			return { target, result: await run(target.uri) };
		}
	} catch (error) {
		// A write that may have landed names where, so the caller checks the
		// branch and database it actually ran on, not today's defaults.
		if (error instanceof Error && error.message.includes(MAY_HAVE_APPLIED)) {
			throw new Error(
				`${error.message} It ran on branch ${target.branch_id}, database ${target.database_name}, as ${target.role_name}.`,
			);
		}
		throw error;
	}
}

type RawResult = z.infer<typeof RawResultSchema>;

/**
 * Said when Neon answered a statement that could write with something we
 * can't read: Neon had accepted it, so it may have committed.
 */
const MAY_HAVE_APPLIED =
	' Neon accepted the request, so the statement may already have been applied: check the data before running it again.';

function checked<S extends z.ZodType>(
	schema: S,
	value: unknown,
	what: string,
	mayHaveWritten = false,
) {
	const result = schema.safeParse(value);
	if (!result.success) {
		const where = result.error.issues
			.slice(0, 3)
			.map((issue) => issue.path.join('.') || 'response')
			.join(', ');
		throw new Error(
			`Unexpected answer from Neon's SQL endpoint for ${what} (${where}).${mayHaveWritten ? MAY_HAVE_APPLIED : ''}`,
		);
	}
	return result.data as z.infer<S>;
}

function shapeResult(raw: RawResult, maxRows = 1000): SqlResult {
	const rows = raw.rows ?? [];
	return {
		command: raw.command ?? '',
		rowCount: raw.rowCount ?? null,
		rows: rows.slice(0, maxRows),
		fields: (raw.fields ?? []).map((field) => ({
			name: field.name,
			dataTypeID: field.dataTypeID,
		})),
		...(rows.length > maxRows ? { truncated: true } : {}),
	};
}

async function runOne(uri: string, statement: Statement): Promise<RawResult> {
	// sql.run is the only caller, and its statement may write.
	return checked(
		RawResultSchema,
		await postSql(uri, statement),
		'a statement',
		true,
	);
}

async function runBatch(
	uri: string,
	statements: Statement[],
	options: BatchOptions,
): Promise<RawResult[]> {
	const mayHaveWritten = options.read_only !== true;
	const raw = checked(
		RawBatchSchema,
		await postSql(uri, { queries: statements }, options),
		'a transaction',
		mayHaveWritten,
	);
	if (raw.results.length !== statements.length) {
		throw new Error(
			`Neon's SQL endpoint answered ${raw.results.length} results for ${statements.length} statements.${mayHaveWritten ? MAY_HAVE_APPLIED : ''}`,
		);
	}
	return raw.results;
}

function targetOutput(target: ResolvedTarget) {
	return {
		branch_id: target.branch_id,
		database_name: target.database_name,
		role_name: target.role_name,
	};
}

async function log(ctx: NeonContext, name: string, input: Target) {
	try {
		// ids only: the statement can hold personal data
		await logEventFromContext(
			ctx,
			`neon.sql.${name}`,
			{
				project_id: input.project_id,
				branch_id: input.branch_id,
				database_name: input.database_name,
			},
			'completed',
		);
	} catch (error) {
		console.warn(`[neon] failed to log sql.${name}:`, error);
	}
}

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	NeonContext,
	z.infer<I>,
	z.infer<O>
>;

function parse<I extends z.ZodType>(schema: I, name: string, input: unknown) {
	const result = schema.safeParse(input ?? {});
	if (!result.success) {
		const issues = result.error.issues
			.slice(0, 5)
			.map((issue) => `${issue.path.join('.') || 'input'}: ${issue.message}`)
			.join('; ');
		throw new Error(`Invalid Neon request for sql.${name}: ${issues}`);
	}
	return result.data as z.infer<I>;
}

/** One statement in a read-only transaction: Postgres refuses any write. */
export const query: Endpoint<
	typeof SqlQueryInputSchema,
	typeof SqlQueryOutputSchema
> = async (ctx, rawInput) => {
	const input = parse(SqlQueryInputSchema, 'query', rawInput);
	const { target, result } = await withConnection(ctx, input, (uri) =>
		runBatch(uri, [{ query: input.sql, params: input.params ?? [] }], {
			read_only: true,
		}),
	);
	await log(ctx, 'query', input);
	return checked(
		SqlQueryOutputSchema,
		{
			...shapeResult(result[0] ?? {}, input.max_rows),
			...targetOutput(target),
		},
		'sql.query output',
	);
};

/** One statement that may change data or schema. */
export const run: Endpoint<
	typeof SqlRunInputSchema,
	typeof SqlQueryOutputSchema
> = async (ctx, rawInput) => {
	const input = parse(SqlRunInputSchema, 'run', rawInput);
	const { target, result } = await withConnection(ctx, input, (uri) =>
		runOne(uri, { query: input.sql, params: input.params ?? [] }),
	);
	await log(ctx, 'run', input);
	return checked(
		SqlQueryOutputSchema,
		{ ...shapeResult(result, input.max_rows), ...targetOutput(target) },
		'sql.run output',
	);
};

export const transaction: Endpoint<
	typeof SqlTransactionInputSchema,
	typeof SqlTransactionOutputSchema
> = async (ctx, rawInput) => {
	const input = parse(SqlTransactionInputSchema, 'transaction', rawInput);
	const statements = input.statements.map((statement) =>
		typeof statement === 'string'
			? { query: statement, params: [] }
			: { query: statement.sql, params: statement.params ?? [] },
	);
	const { target, result } = await withConnection(ctx, input, (uri) =>
		runBatch(uri, statements, {
			isolation_level: input.isolation_level,
			read_only: input.read_only,
		}),
	);
	await log(ctx, 'transaction', input);
	return checked(
		SqlTransactionOutputSchema,
		{
			results: result.map((item) => shapeResult(item, input.max_rows)),
			...targetOutput(target),
		},
		'sql.transaction output',
	);
};

export const listTables: Endpoint<
	typeof SqlListTablesInputSchema,
	typeof SqlListTablesOutputSchema
> = async (ctx, rawInput) => {
	const input = parse(SqlListTablesInputSchema, 'listTables', rawInput);
	const sql = `select n.nspname as schema, c.relname as name,
  case c.relkind when 'r' then 'table' when 'v' then 'view' when 'm' then 'materialized view'
    when 'f' then 'foreign table' when 'p' then 'partitioned table' end as type,
  case when c.reltuples < 0 then null else c.reltuples::bigint end as estimated_rows,
  case when c.relkind in ('r','m','p') then pg_total_relation_size(c.oid) end as total_bytes
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where c.relkind in ('r','v','m','f','p')
  and ($1::text is null or n.nspname = $1::text)
  and ($1::text is not null or (n.nspname not in ('pg_catalog', 'information_schema') and n.nspname not like 'pg_temp%' and n.nspname not like 'pg_toast%'))
order by 1, 2`;
	const { target, result } = await withConnection(ctx, input, (uri) =>
		runBatch(uri, [{ query: sql, params: [input.schema ?? null] }], {
			read_only: true,
		}),
	);
	await log(ctx, 'listTables', input);
	const rows = shapeResult(result[0] ?? {}, 10_000).rows;
	return checked(
		SqlListTablesOutputSchema,
		{
			tables: rows.map((row) => ({
				schema: String(row.schema),
				name: String(row.name),
				type: String(row.type),
				estimated_rows:
					row.estimated_rows == null ? null : Number(row.estimated_rows),
				total_bytes: row.total_bytes == null ? null : Number(row.total_bytes),
			})),
			...targetOutput(target),
		},
		'sql.listTables output',
	);
};

export const describeTable: Endpoint<
	typeof SqlDescribeTableInputSchema,
	typeof SqlDescribeTableOutputSchema
> = async (ctx, rawInput) => {
	const input = parse(SqlDescribeTableInputSchema, 'describeTable', rawInput);
	const schema = input.schema ?? 'public';
	const args = [schema, input.table];
	const statements: Statement[] = [
		{
			query: `select a.attname as name, format_type(a.atttypid, a.atttypmod) as type,
  not a.attnotnull as nullable, pg_get_expr(d.adbin, d.adrelid) as default
from pg_attribute a
join pg_class c on c.oid = a.attrelid join pg_namespace n on n.oid = c.relnamespace
left join pg_attrdef d on d.adrelid = a.attrelid and d.adnum = a.attnum
where n.nspname = $1 and c.relname = $2 and a.attnum > 0 and not a.attisdropped
order by a.attnum`,
			params: args,
		},
		{
			query: `select con.conname as name,
  case con.contype when 'p' then 'primary key' when 'f' then 'foreign key' when 'u' then 'unique'
    when 'c' then 'check' when 'x' then 'exclusion' else con.contype::text end as type,
  pg_get_constraintdef(con.oid) as definition
from pg_constraint con join pg_class c on c.oid = con.conrelid join pg_namespace n on n.oid = c.relnamespace
where n.nspname = $1 and c.relname = $2 order by 1`,
			params: args,
		},
		{
			query: `select indexname as name, indexdef as definition from pg_indexes
where schemaname = $1 and tablename = $2 order by 1`,
			params: args,
		},
	];
	const { target, result } = await withConnection(ctx, input, (uri) =>
		runBatch(uri, statements, { read_only: true }),
	);
	await log(ctx, 'describeTable', input);
	const [columns, constraints, indexes] = result.map(
		(item) => shapeResult(item, 10_000).rows,
	);
	if (!columns?.length) {
		throw new Error(
			`No table "${schema}.${input.table}" in ${target.database_name}.`,
		);
	}
	return checked(
		SqlDescribeTableOutputSchema,
		{
			schema,
			table: input.table,
			columns: columns.map((row) => ({
				name: String(row.name),
				type: String(row.type),
				nullable: Boolean(row.nullable),
				default: row.default == null ? null : String(row.default),
			})),
			constraints: (constraints ?? []).map((row) => ({
				name: String(row.name),
				type: String(row.type),
				definition: String(row.definition),
			})),
			indexes: (indexes ?? []).map((row) => ({
				name: String(row.name),
				definition: String(row.definition),
			})),
			...targetOutput(target),
		},
		'sql.describeTable output',
	);
};

export const explain: Endpoint<
	typeof SqlExplainInputSchema,
	typeof SqlExplainOutputSchema
> = async (ctx, rawInput) => {
	const input = parse(SqlExplainInputSchema, 'explain', rawInput);
	const options = input.analyze
		? 'ANALYZE, BUFFERS, FORMAT JSON'
		: 'FORMAT JSON';
	const { target, result } = await withConnection(ctx, input, (uri) =>
		runBatch(
			uri,
			[
				{
					query: `EXPLAIN (${options}) ${input.sql}`,
					params: input.params ?? [],
				},
			],
			{ read_only: true },
		),
	);
	await log(ctx, 'explain', input);
	const row = shapeResult(result[0] ?? {}).rows[0] ?? {};
	return checked(
		SqlExplainOutputSchema,
		{
			plan: row['QUERY PLAN'] ?? Object.values(row)[0] ?? null,
			...targetOutput(target),
		},
		'sql.explain output',
	);
};

export const listSlowQueries: Endpoint<
	typeof SqlListSlowQueriesInputSchema,
	typeof SqlListSlowQueriesOutputSchema
> = async (ctx, rawInput) => {
	const input = parse(
		SqlListSlowQueriesInputSchema,
		'listSlowQueries',
		rawInput,
	);
	const { target, result } = await withConnection(ctx, input, async (uri) => {
		const [installed] = await runBatch(
			uri,
			[
				{
					query:
						"select 1 from pg_extension where extname = 'pg_stat_statements'",
					params: [],
				},
			],
			{ read_only: true },
		);
		if (!shapeResult(installed ?? {}).rows.length) {
			throw new Error(
				'pg_stat_statements is not installed in this database. Install it with sql.run: CREATE EXTENSION pg_stat_statements',
			);
		}
		return runBatch(
			uri,
			[
				{
					query: `select query, calls, round(mean_exec_time::numeric, 2) as mean_ms,
  round(total_exec_time::numeric, 2) as total_ms, rows
from pg_stat_statements
where mean_exec_time >= $1 and query not ilike '%pg_stat_statements%'
order by mean_exec_time desc limit $2`,
					params: [input.min_mean_ms ?? 0, input.limit ?? 10],
				},
			],
			{ read_only: true },
		);
	});
	await log(ctx, 'listSlowQueries', input);
	return checked(
		SqlListSlowQueriesOutputSchema,
		{ queries: shapeResult(result[0] ?? {}).rows, ...targetOutput(target) },
		'sql.listSlowQueries output',
	);
};

export const sqlEndpoints = {
	query,
	run,
	transaction,
	listTables,
	describeTable,
	explain,
	listSlowQueries,
} as const;

export const sqlEndpointSchemas = {
	'sql.query': { input: SqlQueryInputSchema, output: SqlQueryOutputSchema },
	'sql.run': { input: SqlRunInputSchema, output: SqlQueryOutputSchema },
	'sql.transaction': {
		input: SqlTransactionInputSchema,
		output: SqlTransactionOutputSchema,
	},
	'sql.listTables': {
		input: SqlListTablesInputSchema,
		output: SqlListTablesOutputSchema,
	},
	'sql.describeTable': {
		input: SqlDescribeTableInputSchema,
		output: SqlDescribeTableOutputSchema,
	},
	'sql.explain': {
		input: SqlExplainInputSchema,
		output: SqlExplainOutputSchema,
	},
	'sql.listSlowQueries': {
		input: SqlListSlowQueriesInputSchema,
		output: SqlListSlowQueriesOutputSchema,
	},
} as const;

export const sqlEndpointMeta = {
	'sql.query': {
		riskLevel: 'read',
		description:
			'Run one SQL statement on a Neon branch in a read-only transaction and return its rows. Postgres refuses writes here; use sql.run to change data. Connects with the API key: no connection string needed.',
	},
	'sql.run': {
		riskLevel: 'destructive',
		description:
			'Run one SQL statement on a Neon branch that may change data or schema (INSERT, UPDATE, DELETE, CREATE, ALTER, DROP …). It commits at once. For several statements that must all apply or none, use sql.transaction. To try a change safely, create a branch first and run it there.',
	},
	'sql.transaction': {
		riskLevel: 'destructive',
		description:
			'Run several SQL statements on a Neon branch in one transaction: if one fails, the changes of the others are rolled back (sequence values taken with nextval are not returned, as in any Postgres transaction). Set read_only to refuse writes, isolation_level for stricter isolation.',
	},
	'sql.listTables': {
		riskLevel: 'read',
		description:
			'List the tables, views and materialized views in a Neon database with their schema, estimated row count and size.',
	},
	'sql.describeTable': {
		riskLevel: 'read',
		description:
			'Describe a table in a Neon database: its columns (type, nullability, default), constraints (primary and foreign keys, unique, check) and indexes.',
	},
	'sql.explain': {
		riskLevel: 'read',
		description:
			"Show Postgres's query plan for a statement as JSON. With analyze, the statement runs (read-only) to report real timings and buffer use.",
	},
	'sql.listSlowQueries': {
		riskLevel: 'read',
		description:
			'List the slowest queries by mean execution time from pg_stat_statements, with call counts and total time. Needs the pg_stat_statements extension in the database.',
	},
} as const;
