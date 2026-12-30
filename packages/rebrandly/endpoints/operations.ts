import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { RebrandlyRequest } from '../client';
import { makeRebrandlyRequest } from '../client';
import type { RebrandlyContext } from '../index';
import {
	customerMapKeys,
	getRebrandlyInputSchema,
	getRebrandlyOutputSchema,
	maskedIssuePath,
	rebrandlyInputFields,
	rebrandlyOperationFor,
	rebrandlyPlainValues,
} from './openapi-schema';
import type {
	RebrandlyOperationId,
	RebrandlyOperationInputs,
	RebrandlyOperationOutputs,
} from './operation-types';

export type RebrandlyOperationEndpoint<Id extends RebrandlyOperationId> =
	CorsairEndpoint<
		RebrandlyContext,
		RebrandlyOperationInputs[Id],
		RebrandlyOperationOutputs[Id]
	>;

/**
 * Answer fields that hold a credential: an app key's `apiKey` (account
 * app keys, "only shown on creation"). They're dropped from every answer, at
 * any depth, so the reads that list app keys stay reads (X6/Y27).
 */
const SECRET_FIELDS: ReadonlySet<string> = new Set(['apiKey']);

/** A JSON answer without the SECRET_FIELDS, at any depth. */
// `unknown` because the answer was parsed by its output schema and has any shape.
export function withoutSecretFields(value: unknown, depth = 0): unknown {
	if (depth > 32 || value === null || typeof value !== 'object') return value;
	if (Array.isArray(value)) {
		return value.map((item) => withoutSecretFields(item, depth + 1));
	}
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !SECRET_FIELDS.has(key))
			.map(([key, inner]) => [key, withoutSecretFields(inner, depth + 1)]),
	);
}

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected (a type, the
 * allowed values, a limit) rather than the value sent. Map keys (metadata keys) are masked, and so is every unknown key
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
										rebrandlyInputFields(id)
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
 * A map of lists in the query (analytics.query `filters`) goes out as
 * Rebrandly documents several values: `filters[country_code][]=US&
 * filters[country_code][]=PL`. Core alone would write
 * `filters[country_code]=US` for each.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function rebrandlyQuery(
	query: Record<string, unknown>,
): Record<string, unknown> {
	// `unknown` because each value keeps its validated type.
	const result: Record<string, unknown> = {};
	for (const [name, value] of Object.entries(query)) {
		if (value && typeof value === 'object' && !Array.isArray(value)) {
			const entries = Object.entries(value);
			if (entries.some(([, inner]) => Array.isArray(inner))) {
				for (const [key, inner] of entries) {
					result[
						Array.isArray(inner) ? `${name}[${key}][]` : `${name}[${key}]`
					] = inner;
				}
				continue;
			}
		}
		result[name] = value;
	}
	return result;
}

/**
 * The values the plugin filled in from the spec's defaults (fields the caller
 * left out): not the caller's data, so never scrubbed from a reason (Y98).
 */
// `unknown` because the raw input is whatever the caller passed.
function filledDefaults(input: unknown, data: object): string[] {
	const given = typeof input === 'object' && input !== null ? input : {};
	return Object.entries(data)
		.filter(
			([name, value]) =>
				!(name in given) &&
				(typeof value === 'string' || typeof value === 'number'),
		)
		.map(([, value]) => String(value));
}

/** The POST routes that only read (searches with a JSON body). */
const REBRANDLY_POST_READS: ReadonlySet<string> = new Set([
	'links.searchByBody',
	'links.countSearchByBody',
]);

/**
 * What a write Rebrandly accepted (2xx) returns when the answer isn't the
 * documented one: done, why, and the answer as it came (long text cut).
 */
// `unknown` because the answer is whatever Rebrandly sent.
export function landedWrite(id: string, problem: string, answer: unknown) {
	return {
		done: true,
		note: `Rebrandly accepted ${id} (2xx), but ${problem}. It has happened: don't send it again.`,
		answer:
			typeof answer === 'string' && answer.length > 2000
				? `${answer.slice(0, 2000)}...`
				: (answer ?? null),
	};
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createRebrandlyOperation<Id extends RebrandlyOperationId>(
	id: Id,
): RebrandlyOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = rebrandlyOperationFor(id);
		const parsedInput = getRebrandlyInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for rebrandly ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = rebrandlyInputFields(id);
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

		const request: RebrandlyRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query: rebrandlyQuery(query),
			headers,
			sensitive: customerMapKeys(operation.input, parsedInput.data),
			plain: [
				...rebrandlyPlainValues(id),
				// Defaults the plugin filled in are not the caller's (Y98).
				...filledDefaults(input, parsedInput.data),
			],
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A write Rebrandly answered with a 2xx has happened: an answer it
		// doesn't document comes back as it is, with a note, never as an error
		// that would make the agent send it again (Y90). A read (a GET or one of
		// the POST searches) with such an answer is an error.
		const wrote = operation.method !== 'GET' && !REBRANDLY_POST_READS.has(id);
		let landed: string | undefined;
		const result = await makeRebrandlyRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Rebrandly answer.
		const html =
			typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result);
		// An empty 2xx (a 204, or a 200 with no body) is success on every route
		// (Y105). Core reads an empty body, and JSON it can't parse, as
		// `undefined`; Rebrandly's JSON answers parse.
		const empty = result === undefined || result === '';
		if (html) {
			const problem = 'answered with an HTML page, not JSON';
			if (!wrote) throw new Error(`Rebrandly ${id} ${problem}`);
			landed = `it ${problem}`;
		}
		response = empty ? { success: true } : result;

		if (landed === undefined && !empty) {
			// The output schema is built from the documented response; a read whose
			// body doesn't match it is an error, never replaced with a default.
			const parsedOutput = getRebrandlyOutputSchema(id).safeParse(response);
			if (parsedOutput.success) {
				response = parsedOutput.data;
			} else if (wrote) {
				landed = `its answer did not match the documented schema (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`;
			} else {
				throw new Error(
					`Rebrandly ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
				);
			}
		}

		// Inputs and results hold link destinations, teammate emails and names, and billing details: log only which operation ran.
		await logEventFromContext(
			ctx,
			'rebrandly.operation',
			{ operationId: id },
			'completed',
		);
		const answer = withoutSecretFields(response);
		return (
			landed === undefined ? answer : landedWrite(id, landed, answer)
		) as RebrandlyOperationOutputs[Id];
	};
}
