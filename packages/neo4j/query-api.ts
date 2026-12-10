import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { Neo4jQueryCredential } from './auth';
import { credentialSecrets, neo4jCredential, neo4jQueryBase } from './auth';
import type { Neo4jCallContext, Neo4jRequest } from './client';
import {
	encodeNeo4jPathValue,
	statusDescription,
	withoutRequestData,
} from './client';

/**
 * Neo4j's Query API (https://neo4j.com/docs/query-api/current/): Cypher over
 * HTTP on the database server itself, `POST /db/<database>/query/v2` for one
 * statement in its own transaction and `/db/<database>/query/v2/tx/...` for
 * explicit transactions. It takes the database user's name and password as
 * HTTP Basic auth. Core's transport returns a body or one header, not both,
 * and a transaction's `neo4j-cluster-affinity` header must come back with its
 * body, so these calls use fetch directly.
 */

/** The header Aura uses to pin a transaction to one cluster member; later calls must replay it. */
export const NEO4J_AFFINITY_HEADER = 'neo4j-cluster-affinity';

/** How long a Query API call may take when it sets no `maxExecutionTime`. */
export const NEO4J_QUERY_TIMEOUT_MS = 120_000;

/** A call with `maxExecutionTime` waits that long plus this margin, for the server's answer. */
const EXECUTION_MARGIN_MS = 15_000;

/** The longest any Query API call waits. */
export const NEO4J_QUERY_MAX_TIMEOUT_MS = 900_000;

/**
 * How long a call waits: two minutes, or the statement's own
 * `maxExecutionTime` (seconds) plus 15 seconds when that is longer, up to 15
 * minutes.
 */
// `unknown` because the body is the validated input of any Query API operation.
export function neo4jQueryTimeoutMs(body: unknown): number {
	const seconds =
		typeof body === 'object' && body !== null && 'maxExecutionTime' in body
			? body.maxExecutionTime
			: undefined;
	if (typeof seconds !== 'number' || !Number.isFinite(seconds)) {
		return NEO4J_QUERY_TIMEOUT_MS;
	}
	return Math.min(
		Math.max(NEO4J_QUERY_TIMEOUT_MS, seconds * 1000 + EXECUTION_MARGIN_MS),
		NEO4J_QUERY_MAX_TIMEOUT_MS,
	);
}

/**
 * Namespaces of Neo4j's built-in functions and procedures (`db.labels`,
 * `date.truncate`, `vector.similarity.cosine`, `graph.names`). A call into
 * any other namespace comes from a server plugin (APOC, GDS, neosemantics,
 * GenAI, a custom one), which can fetch a URL (`n10s.rdf.stream.fetch`),
 * write a file or call a billed model even in a read transaction.
 */
const BUILT_IN_NAMESPACES = [
	'db',
	'tx',
	'date',
	'datetime',
	'localdatetime',
	'localtime',
	'time',
	'duration',
	'point',
	'vector',
	'graph',
];
const BUILT_IN = `(?:${BUILT_IN_NAMESPACES.join('|')})\\s*\\.`;

/**
 * Cypher that `query.read` refuses: statements that reach outside the
 * database or change the server even in a read transaction. `LOAD CSV`
 * fetches a URL or reads a server file; a procedure or function outside the
 * built-in namespaces comes from a plugin; `dbms.*` runs server
 * administration. `query.run` (approval) runs them.
 */
const READ_REFUSED: readonly RegExp[] = [
	/\bload\s+csv\b/i,
	// A procedure call outside the built-in namespaces, with or without
	// parentheses (`CALL dbms.components`, `CALL n10s.rdf.stream.fetch(...)`).
	new RegExp(`\\bcall\\s+(?!${BUILT_IN})[A-Za-z_]\\w*\\s*\\.`, 'i'),
	// A namespaced function or procedure call anywhere outside them
	// (`RETURN apoc.convert.toJson(n)`).
	new RegExp(
		`(?<![\\w$.])(?!${BUILT_IN})[A-Za-z_]\\w*(?:\\s*\\.\\s*[A-Za-z_]\\w*)+\\s*\\(`,
		'i',
	),
];

/**
 * The two forms a statement is checked in: as written (backticks dropped, so
 * `` `apoc`.`load`.json `` reads as `apoc.load.json`), and without comments,
 * so `apoc/* *\/.load.json` doesn't hide a call. A `//` inside a string can
 * swallow the rest of a line in the second form, which the first still holds.
 */
function checkedForms(statement: string): string[] {
	const raw = statement.replaceAll('`', '');
	const bare = statement
		.replace(/\/\*[\s\S]*?(\*\/|$)/g, ' ')
		.replace(/\/\/[^\n]*/g, ' ')
		.replaceAll('`', '');
	return [raw, bare];
}

/** Whether `query.read` refuses a statement (see READ_REFUSED). */
export function isRefusedReadStatement(statement: string): boolean {
	return checkedForms(statement).some((form) =>
		READ_REFUSED.some((pattern) => pattern.test(form)),
	);
}

/**
 * The status that matches a Neo4j error code's classification. The Query API
 * answers 202 before it knows whether a statement succeeded, so a failed
 * statement comes back as 202 with `errors`; the code
 * (`Neo.ClientError.Statement.SyntaxError`) says what kind of failure it was.
 */
export function statusForNeo4jCode(code: unknown): number {
	if (typeof code !== 'string') return 400;
	if (code === 'Neo.ClientError.Security.Unauthorized') return 401;
	if (code.startsWith('Neo.ClientError.Security.')) return 403;
	if (code.startsWith('Neo.TransientError.')) return 503;
	if (code.startsWith('Neo.DatabaseError.')) return 500;
	return 400;
}

// `unknown` because the body is untrusted server JSON.
function errorsOf(body: unknown): unknown[] | undefined {
	if (typeof body !== 'object' || body === null || !('errors' in body)) {
		return undefined;
	}
	return Array.isArray(body.errors) && body.errors.length > 0
		? body.errors
		: undefined;
}

// `unknown` because the first error entry is untrusted server JSON.
function codeOf(entry: unknown): unknown {
	return typeof entry === 'object' && entry !== null && 'code' in entry
		? entry.code
		: undefined;
}

function queryCredential(ctx: Neo4jCallContext): Neo4jQueryCredential {
	const credential = neo4jCredential(ctx.key);
	if (credential.api !== 'query') {
		throw new AuthMissingError(
			'neo4j',
			'api_key',
			'Neo4j Query API calls need the database server URL (query_url), user name (query_username) and password (query_password) on the account.',
		);
	}
	return credential;
}

function filledPath(request: Neo4jRequest): string {
	return request.path.replace(/\{(\w+)\}/g, (_, name: string) => {
		const value = request.pathParameters?.[name];
		if (value === undefined) {
			throw new Error(`Neo4j path value ${name} is missing`);
		}
		return encodeNeo4jPathValue(value);
	});
}

/**
 * Sends one Query API call to the account's database server and returns its
 * JSON answer. A `transactions.begin` answer carries the server's
 * `neo4j-cluster-affinity` header as `clusterAffinity`, which
 * `transactions.run`, `commit` and `rollback` send back. Errors (a 4xx/5xx, or
 * a 202 whose body lists `errors`) raise `ApiError` with Neo4j's code in the
 * message and without the statement, parameters or password. Nothing is
 * retried: a statement may have written before its answer was lost.
 */
export async function makeNeo4jQueryRequest(
	ctx: Neo4jCallContext,
	id: string,
	request: Neo4jRequest,
): Promise<unknown> {
	const credential = queryCredential(ctx);
	const base = neo4jQueryBase(credential.url);
	// `unknown` because the body is the validated input of a Query API operation.
	let body: unknown = request.body;
	if (id === 'query.read') {
		const statement =
			typeof body === 'object' && body !== null && 'statement' in body
				? body.statement
				: undefined;
		if (typeof statement === 'string' && isRefusedReadStatement(statement)) {
			throw new Error(
				'Neo4j query.read runs plain reads only: LOAD CSV and procedures or functions outside the built-in namespaces (db, tx, date, datetime, time, duration, point, vector, graph), such as apoc.*, n10s.*, gds.*, genai.* or dbms.*, can reach outside the database or change the server. Use query.run, which needs approval.',
			);
		}
		// The server refuses any write in a read transaction.
		body = { ...(body as Record<string, unknown>), accessMode: 'Read' };
	}
	const path = filledPath(request);
	const url = `${base}${path}`;
	const headers: Record<string, string> = {
		accept: 'application/json',
		...(request.headers ?? {}),
	};
	// The discovery route at the server root takes no login.
	if (id !== 'query.discover') {
		headers.authorization = `Basic ${Buffer.from(
			`${credential.username}:${credential.password}`,
		).toString('base64')}`;
	}
	if (body !== undefined) headers['content-type'] = 'application/json';

	const fail = (status: number, answer: unknown): ApiError =>
		withoutRequestData(
			new ApiError(
				{
					method: request.method,
					url: request.path,
					path: request.pathParameters,
					body,
				},
				{
					url,
					ok: false,
					status,
					statusText: statusDescription(status),
					body: answer,
				},
				'',
			),
			undefined,
			base,
			[...credentialSecrets(credential), ...(request.sensitive ?? [])],
			request.kept,
		);

	let response: Response;
	try {
		response = await fetch(url, {
			method: request.method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'error',
			signal: AbortSignal.timeout(neo4jQueryTimeoutMs(body)),
		});
	} catch (error) {
		if (error instanceof Error && error.name === 'TimeoutError') {
			throw new Error(
				`Neo4j ${id} got no answer from the database server within ${Math.round(neo4jQueryTimeoutMs(body) / 1000)} seconds`,
			);
		}
		throw new Error(`Could not reach the Neo4j database server for ${id}`);
	}
	const text = await response.text();
	// `unknown` because the answer is untrusted until the output schema parses it.
	let answer: unknown;
	if (text.trim().length > 0) {
		try {
			answer = JSON.parse(text);
		} catch {
			// The body stays out of the message: it can hold graph data.
			if (!response.ok) throw fail(response.status, undefined);
			throw new Error(`Neo4j ${id} answered with a body that is not JSON`);
		}
	}
	if (!response.ok) throw fail(response.status, answer);
	const errors = errorsOf(answer);
	if (errors) throw fail(statusForNeo4jCode(codeOf(errors[0])), answer);
	if (id === 'transactions.rollback') return { success: true };
	if (answer === undefined) {
		throw new Error(`Neo4j ${id} answered without a JSON body`);
	}
	const affinity = response.headers.get(NEO4J_AFFINITY_HEADER);
	if (
		id === 'transactions.begin' &&
		affinity &&
		typeof answer === 'object' &&
		answer !== null &&
		!Array.isArray(answer)
	) {
		return { ...answer, clusterAffinity: affinity };
	}
	return answer;
}
