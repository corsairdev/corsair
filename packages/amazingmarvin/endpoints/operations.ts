import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { AmazingMarvinRequest } from '../client';
import { MALFORMED_MARVIN_JSON, makeAmazingMarvinRequest } from '../client';
import type { AmazingMarvinContext } from '../index';
import {
	amazingmarvinInputFields,
	amazingmarvinOperationFor,
	getAmazingMarvinInputSchema,
	getAmazingMarvinOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AmazingMarvinOperationId,
	AmazingMarvinOperationInputs,
	AmazingMarvinOperationOutputs,
} from './operation-types';

const fullAccessOperations = new Set([
	'attachments.getDownloadLink',
	'documents.create',
	'documents.delete',
	'documents.get',
	'documents.update',
	'notebooks.get',
	'notebooks.list',
	'reminders.deleteAll',
	'reminders.list',
	'rewards.reset',
]);

export type AmazingMarvinOperationEndpoint<
	Id extends AmazingMarvinOperationId,
> = CorsairEndpoint<
	AmazingMarvinContext,
	AmazingMarvinOperationInputs[Id],
	AmazingMarvinOperationOutputs[Id]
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
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										amazingmarvinInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: (issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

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
		throw new Error(
			`AmazingMarvin ${id} answered with a body that is not JSON`,
		);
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
 * Query values: lists repeat the key (or go out as one joined value where
 * the spec says `explode: false`), maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown, join?: string): unknown {
	if (Array.isArray(value) && join !== undefined) {
		return value.map(String).join(join);
	}
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createAmazingMarvinOperation<
	Id extends AmazingMarvinOperationId,
>(id: Id): AmazingMarvinOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = amazingmarvinOperationFor(id);
		const parsedInput = getAmazingMarvinInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for amazingmarvin ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = amazingmarvinInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		// `unknown` because a raw body is a validated JSON value or a file.
		let rawBody: unknown;
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (field.in === 'rawBody') {
				rawBody = value;
				continue;
			}
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'header':
					headers[field.header ?? field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: AmazingMarvinRequest = {
			method: operation.method,
			fullAccess:
				fullAccessOperations.has(id) ||
				(id === 'habits.list' && query.raw === 1),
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
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		if (
			id === 'notebooks.get' &&
			Boolean(query.id) === Boolean(query.parentId)
		) {
			throw new Error(
				'Pass either id or parentId to get an Amazing Marvin notebook',
			);
		}
		if (id === 'tracking.list') {
			const hasIds = Array.isArray(body.taskIds);
			const hasDate = typeof body.date === 'string';
			const hasZone = typeof body.timeZone === 'number';
			if (hasIds === hasDate || hasDate !== hasZone) {
				throw new Error(
					'Pass up to 100 task IDs, or a date and timezone offset',
				);
			}
		}
		if (id === 'habits.update') {
			const hasTime = typeof body.time === 'number';
			const hasValue = typeof body.value === 'number';
			const hasHistory = Array.isArray(body.history);
			const hasUndo = body.undo === true;
			if (
				hasTime !== hasValue ||
				Number(hasTime) + Number(hasHistory) + Number(hasUndo) !== 1 ||
				(hasHistory &&
					Array.isArray(body.history) &&
					body.history.length % 2 !== 0)
			) {
				throw new Error(
					'Choose a time and value, undo, or an even-length Amazing Marvin habit history',
				);
			}
		}
		if (
			id === 'documents.create' &&
			(typeof rawBody !== 'object' || rawBody === null)
		) {
			throw new Error('Pass an Amazing Marvin document with a database');
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		let status: number;
		if (operation.response === 'text') {
			request.responseType = 'binary';
			request.headers = {
				Accept: 'text/plain, text/markdown, */*',
				...headers,
			};
			const result = await makeAmazingMarvinRequest(ctx, request);
			const binary = result.body;
			status = result.status;
			if (!isBinaryResponse(binary))
				throw new Error('AmazingMarvin returned no body');
			// A text route answers text; an HTML page is a proxy or login page.
			const type = (binary.contentType ?? '').toLowerCase();
			if (!type.startsWith('text/') || type.startsWith('text/html')) {
				throw new Error(
					`AmazingMarvin ${id} answered with ${type || 'no content type'}, not text`,
				);
			}
			response = {
				text: new TextDecoder().decode(binary.bytes),
				contentType: binary.contentType ?? null,
			};
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: JSON is fine, but bytes that aren't JSON point at
			// something other than AmazingMarvin (a proxy page) and throw instead of
			// counting as a success.
			const result = await makeAmazingMarvinRequest(ctx, request);
			status = result.status;
			decodeMaybeEmpty(id, result.body);
			response = { success: true };
		} else {
			const answer = await makeAmazingMarvinRequest(ctx, request);
			status = answer.status;
			let result = answer.body;
			if (
				id === 'documents.get' &&
				typeof result === 'object' &&
				result !== null &&
				'error' in result &&
				result.error === 'not_found'
			) {
				throw new Error('Amazing Marvin document not found');
			}
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a AmazingMarvin answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`AmazingMarvin ${id} answered with an HTML page, not JSON`,
				);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			if (result === undefined) {
				throw new Error(
					`AmazingMarvin ${id} answered without a valid JSON body`,
				);
			}
			response =
				result === MALFORMED_MARVIN_JSON &&
				(id === 'tasks.create' ||
					id === 'projects.create' ||
					id === 'events.create')
					? { success: true, status, responseUnrecognized: true }
					: result === EMPTY
						? { success: true }
						: result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getAmazingMarvinOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`AmazingMarvin ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold task and habit records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'amazingmarvin.operation',
				{ operationId: id },
				'completed',
			);
		return stripSecretFields(
			parsedOutput.data,
		) as AmazingMarvinOperationOutputs[Id];
	};
}

/** Profile documents can contain saved credentials, including webhook header dictionaries. */
function stripSecretFields(data: unknown): unknown {
	const pending = [data];
	while (pending.length > 0) {
		const next = pending.pop();
		if (typeof next !== 'object' || next === null) continue;
		const fields = next as Record<string, unknown>;
		for (const [name, value] of Object.entries(fields)) {
			if (
				/^(?:headers|authorization|cookies?|passwords?|api[_-]?keys?|api[_-]?tokens?|full[_-]?access[_-]?tokens?|access[_-]?tokens?|refresh[_-]?tokens?|client[_-]?secrets?|webhook[_-]?secrets?|x-webhook-secret)$/i.test(
					name,
				)
			) {
				delete fields[name];
			} else if (typeof value === 'object' && value !== null) {
				pending.push(value);
			}
		}
	}
	return data;
}
