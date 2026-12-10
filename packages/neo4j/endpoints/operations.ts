import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import {
	agentAnswerOf,
	NEO4J_AGENT_TIMEOUT_MS,
	sendNeo4jDirect,
	startedImportOf,
} from '../aura-direct';
import { isNeo4jQueryOperation } from '../auth';
import type { Neo4jRequest } from '../client';
import { makeNeo4jRequest } from '../client';
import type { Neo4jContext } from '../index';
import { makeNeo4jQueryRequest } from '../query-api';
import {
	customerMapKeys,
	getNeo4jInputSchema,
	getNeo4jOutputSchema,
	listedValuesSent,
	maskedIssuePath,
	neo4jInputFields,
	neo4jOperationFor,
} from './openapi-schema';
import type {
	Neo4jOperationId,
	Neo4jOperationInputs,
	Neo4jOperationOutputs,
} from './operation-types';

export type Neo4jOperationEndpoint<Id extends Neo4jOperationId> =
	CorsairEndpoint<
		Neo4jContext,
		Neo4jOperationInputs[Id],
		Neo4jOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										neo4jInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

/**
 * Aura's v1 snapshot create and restore routes document a JSON body with no
 * fields: they get `{}`.
 */
const EMPTY_JSON_BODY: ReadonlySet<string> = new Set([
	'instances.snapshots.create',
	'instances.snapshots.restore',
]);

/** Marks a 2xx that came back without a body. */
const EMPTY = Symbol('empty');

/**
 * The body of a route the spec documents as JSON or no body at all, read as
 * bytes: nothing (or whitespace) is a bodiless success, anything else must
 * be JSON. A body that isn't is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport and is parsed by the output schema next.
export function decodeMaybeEmpty(id: string, value: unknown): unknown {
	if (!isBinaryResponse(value)) return value;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return EMPTY;
	try {
		return JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Neo4j ${id} answered with a body that is not JSON`);
	}
}

// `unknown` because the value came from core's binary transport.
function isBinaryResponse(value: unknown): value is BinaryResponse {
	return (
		typeof value === 'object' &&
		value !== null &&
		'bytes' in value &&
		value.bytes instanceof Uint8Array
	);
}

/**
 * Query values: lists repeat the key, maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown): unknown {
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

/** What a 2xx answer held, read from its bytes. */
type Answer =
	| { kind: 'empty' }
	| { kind: 'json'; value: unknown }
	| { kind: 'other'; why: string; value: string };

/**
 * A 2xx answer: nothing (or whitespace) is an empty answer, JSON is parsed,
 * and anything else is kept as text (cut to 2,000 characters) with what it
 * was. Core turns an empty body and JSON it can't read both into
 * `undefined`, so JSON routes are read as bytes to tell them apart.
 */
// `unknown` because the value is core's binary answer, a parsed body or text.
export function readAnswer(raw: unknown): Answer {
	if (raw === undefined || raw === null) return { kind: 'empty' };
	const text = isBinaryResponse(raw)
		? new TextDecoder().decode(raw.bytes)
		: typeof raw === 'string'
			? raw
			: undefined;
	if (text === undefined) return { kind: 'json', value: raw };
	if (text.trim().length === 0) return { kind: 'empty' };
	try {
		return { kind: 'json', value: JSON.parse(text) };
	} catch {
		return {
			kind: 'other',
			why: /^\s*<(!doctype|html)/i.test(text)
				? 'an HTML page, not JSON'
				: 'a body that is not JSON',
			value: text.slice(0, 2000),
		};
	}
}

/**
 * Y90: a write Neo4j answered with a 2xx has landed. When its answer is not
 * the documented shape (a body where none is documented, an HTML page, text,
 * other fields), it comes back as it came, masked like any answer (Y110),
 * with a note: never as an error, which would invite the agent to send the
 * write again. Core hands back a success without its exact code, so the
 * status is `2xx`.
 */
export function landedWrite(
	id: string,
	why: string,
	// `unknown` because the answer is whatever Neo4j sent.
	answer: unknown,
): { landed: true; status: '2xx'; note: string; answer: unknown } {
	return {
		landed: true,
		status: '2xx',
		note: `Neo4j answered ${id} with a 2xx, so the write is done, but the answer was ${why}. Don't send it again: read the record to check it.`,
		answer: answer ?? null,
	};
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createNeo4jOperation<Id extends Neo4jOperationId>(
	id: Id,
): Neo4jOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = neo4jOperationFor(id);
		const parsedInput = getNeo4jInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for neo4j ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = neo4jInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = queryValue(value);
					break;
			}
		}

		const request: Neo4jRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
			kept: listedValuesSent(operation.input, parsedInput.data),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		} else if (EMPTY_JSON_BODY.has(id)) {
			request.body = {};
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// Y90: a write answered with a 2xx has landed (landedWrite);
		// Y105: an empty 2xx is a success on every route.
		const write = operation.method !== 'GET';
		let unexpected: string | undefined;
		let emptyAnswer = false;
		if (id === 'projects.agents.invoke') {
			// Read with fetch: the invocation id comes back as a header, and
			// an invocation may run Neo4j's full 3 minutes (aura-direct.ts).
			response = agentAnswerOf(
				await sendNeo4jDirect(ctx, request, NEO4J_AGENT_TIMEOUT_MS),
			);
		} else if (id === 'projects.unstructuredImportJobs.create') {
			// The job has started once Neo4j answers 2xx: its Location and any
			// body come back as they are, never as an error (Y58, Y90).
			response = startedImportOf(await sendNeo4jDirect(ctx, request));
		} else if (isNeo4jQueryOperation(id)) {
			// The Query API runs on the account's database server (query-api.ts).
			response = await makeNeo4jQueryRequest(ctx, id, request);
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const answer = readAnswer(await makeNeo4jRequest(ctx, request));
			if (answer.kind === 'empty') {
				emptyAnswer = true;
				response = { success: true };
			} else if (write) {
				unexpected =
					answer.kind === 'json'
						? 'a body, where the route is documented without one'
						: answer.why;
				response = answer.value;
			} else {
				throw new Error(
					`Neo4j ${id} answered with a body; the route is documented without one`,
				);
			}
		} else {
			// Read as bytes, so an empty 2xx is told from a body that isn't JSON (Y105).
			request.responseType = 'binary';
			const result = await makeNeo4jRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Neo4j answer.
			const answer = readAnswer(result);
			if (answer.kind === 'empty') {
				emptyAnswer = true;
				response = { success: true };
			} else if (answer.kind === 'json') {
				response = answer.value;
			} else if (write) {
				unexpected = answer.why;
				response = answer.value;
			} else {
				throw new Error(`Neo4j ${id} answered with ${answer.why}`);
			}
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = emptyAnswer
			? ({ success: true, data: response } as const)
			: getNeo4jOutputSchema(id).safeParse(response);
		if (write && (unexpected !== undefined || !parsedOutput.success)) {
			await logEventFromContext(
				ctx,
				'neo4j.operation',
				{ operationId: id, unexpectedAnswer: true },
				'completed',
			);
			// The write landed: its answer comes back masked, as it came (Y90, Y110).
			return landedWrite(
				id,
				unexpected ??
					(parsedOutput.success
						? 'not the documented shape'
						: `not the documented shape (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`),
				response,
			) as unknown as Neo4jOperationOutputs[Id];
		}
		if (!parsedOutput.success) {
			throw new Error(
				`Neo4j ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold graph data, user emails and instance details: log only which operation ran.
		await logEventFromContext(
			ctx,
			'neo4j.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as Neo4jOperationOutputs[Id];
	};
}
