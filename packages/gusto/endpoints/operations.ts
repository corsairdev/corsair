import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { GustoRequest } from '../client';
import { makeGustoPagedRequest, makeGustoRequest } from '../client';
import type { GustoContext } from '../index';
import {
	GUSTO_LISTS_WITHOUT_CASE_NUMBERS,
	withoutFullTaxIds,
} from '../sensitive';
import {
	getGustoInputSchema,
	getGustoOutputSchema,
	getGustoResponseBodySchema,
	gustoEmptyAsNull,
	gustoFieldsAt,
	gustoInputFields,
	gustoOperationFor,
	gustoPagesWithHeaders,
	maskedIssuePath,
	plainSentValues,
} from './openapi-schema';
import type {
	GustoOperationId,
	GustoOperationInputs,
	GustoOperationOutputs,
} from './operation-types';

export type GustoOperationEndpoint<Id extends GustoOperationId> =
	CorsairEndpoint<
		GustoContext,
		GustoOperationInputs[Id],
		GustoOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent ("Invalid input: expected string, received number"). Map keys
 * (metadata keys) are masked, and so is every unknown key the caller sent; the
 * message lists the fields that object takes instead (Y47).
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
			const fields = (names: readonly string[]) =>
				names.length > 40
					? `${names.slice(0, 40).join(', ')} and ${names.length - 40} more`
					: names.join(', ') || 'no fields';
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'}; ${
							issue.path.length === 0 && mode === 'input'
								? `this operation takes ${fields(gustoInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(gustoFieldsAt(id, issue.path))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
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
		throw new Error(`Gusto ${id} answered with a body that is not JSON`);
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
 * each named field goes to the path or the query string as the spec says, and everything else is the request body.
 */
export function createGustoOperation<Id extends GustoOperationId>(
	id: Id,
): GustoOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = gustoOperationFor(id);
		const parsedInput = getGustoInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for gusto ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = gustoInputFields(id);

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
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
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: GustoRequest = {
			method: operation.method,
			plain: plainSentValues(operation.input, parsedInput.data),
			path: operation.path,
			pathParameters,
			query,
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.emptyOk || operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[name] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		// A body came back on a route that may answer without one.
		let bodyOnly = false;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const answer = decodeMaybeEmpty(id, await makeGustoRequest(ctx, request));
			if (answer !== EMPTY) {
				throw new Error(
					`Gusto ${id} answered with a body; the route is documented without one`,
				);
			}
			response = { success: true };
		} else if (gustoPagesWithHeaders(operation)) {
			// The page's totals come back in headers: the answer carries them next
			// to the documented body (docs.gusto.com/app-integrations/docs/pagination).
			const page = await makeGustoPagedRequest(ctx, request);
			if (
				typeof page.body === 'string' &&
				/^\s*<(!doctype|html)/i.test(page.body)
			) {
				throw new Error(`Gusto ${id} answered with an HTML page, not JSON`);
			}
			if (page.body === undefined || typeof page.body === 'string') {
				throw new Error(`Gusto ${id} answered without a valid JSON body`);
			}
			response = { data: page.body, ...page.paging };
		} else {
			let result = await makeGustoRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Gusto answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`Gusto ${id} answered with an HTML page, not JSON`);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			if (result === undefined) {
				throw new Error(`Gusto ${id} answered without a valid JSON body`);
			}
			bodyOnly = operation.emptyOk === true && result !== EMPTY;
			response = result === EMPTY ? { success: true } : result;
		}

		// A company's full EIN (and the deprecated employee `ssn`) never reach the
		// caller; masked forms stay. Lists also leave out child-support case,
		// order and remittance numbers (the single-record reads keep them).
		response = withoutFullTaxIds(
			response,
			!GUSTO_LISTS_WITHOUT_CASE_NUMBERS.has(id),
		);

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const outputSchema = bodyOnly
			? getGustoResponseBodySchema(id)
			: getGustoOutputSchema(id);
		const parsedOutput = outputSchema.safeParse(
			gustoEmptyAsNull(outputSchema, response),
		);
		if (!parsedOutput.success) {
			throw new Error(
				`Gusto ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold employee, pay, benefit and tax details: log only which operation ran.
		await logEventFromContext(
			ctx,
			'gusto.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as GustoOperationOutputs[Id];
	};
}
