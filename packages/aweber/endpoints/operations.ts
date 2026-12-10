import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { AWeberRequest } from '../client';
import { makeAWeberRequest } from '../client';
import type { AWeberContext } from '../index';
import {
	AWEBER_BODY_OPERATIONS,
	AWEBER_JSON_QUERY_FIELDS,
	AWEBER_LOCATION_OPERATIONS,
	splitNamedOperation,
} from './named';
import {
	aweberInputFields,
	aweberOperationFor,
	aweberPlainValues,
	customerMapKeys,
	getAWeberInputSchema,
	getAWeberOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AWeberOperationId,
	AWeberOperationInputs,
	AWeberOperationOutputs,
} from './operation-types';

export type AWeberOperationEndpoint<Id extends AWeberOperationId> =
	CorsairEndpoint<
		AWeberContext,
		AWeberOperationInputs[Id],
		AWeberOperationOutputs[Id]
	>;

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
										aweberInputFields(id)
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
		throw new Error(`AWeber ${id} answered with a body that is not JSON`);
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

/** Query values: lists repeat the key, maps go out as `name[key]=value`. */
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

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or the query string as the spec says, and everything else is the request body.
 */
export function createAWeberOperation<Id extends AWeberOperationId>(
	id: Id,
): AWeberOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = aweberOperationFor(id);
		const parsedInput = getAWeberInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for aweber ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = aweberInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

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
					// Find filters AWeber reads as one JSON string (tags, custom fields).
					query[field.wire] = AWEBER_JSON_QUERY_FIELDS.has(field.wire)
						? JSON.stringify(value)
						: queryValue(value);
					break;
			}
		}

		// A named operation's fixed `ws.op` (and a count's `ws.show`) rides in
		// the route; it goes out in the query, after the caller's fields.
		const named = splitNamedOperation(operation.path);
		const request: AWeberRequest = {
			method: operation.method,
			path: named.path,
			pathParameters,
			query: { ...query, ...named.query },
			// A route that may answer with no body is read as bytes: core turns
			// both an empty body and JSON it can't decode into `undefined`, and
			// only the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
			plain: aweberPlainValues(id),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		// A custom field create and a subscriber move name their action in the body.
		const bodyOperation = AWEBER_BODY_OPERATIONS[id];
		if (bodyOperation) body['ws.op'] = bodyOperation;
		if (operation.request === 'json') {
			request.body = body;
		} else if (operation.request === 'form') {
			const form = new URLSearchParams();
			for (const [name, value] of Object.entries(body)) {
				if (value === null) continue;
				form.append(
					name,
					typeof value === 'object' ? JSON.stringify(value) : String(value),
				);
			}
			request.body = form.toString();
			request.mediaType = 'application/x-www-form-urlencoded';
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (AWEBER_LOCATION_OPERATIONS.has(id)) {
			// The 201/202 body is empty; the record's URL is in `Location`.
			const location = await makeAWeberRequest(ctx, {
				...request,
				responseHeader: 'Location',
			});
			response =
				typeof location === 'string' && /^https:\/\//.test(location)
					? { location }
					: {};
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so it throws instead of counting
			// as a success.
			const answer = decodeMaybeEmpty(
				id,
				await makeAWeberRequest(ctx, request),
			);
			if (answer !== EMPTY) {
				throw new Error(
					`AWeber ${id} answered with a body; the route is documented without one`,
				);
			}
			response = { success: true };
		} else {
			const result = await makeAWeberRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a AWeber answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`AWeber ${id} answered with an HTML page, not JSON`);
			}
			if (result === undefined) {
				throw new Error(`AWeber ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getAWeberOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`AWeber ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold subscriber emails, names, IP addresses, locations and activity: log only which operation ran.
		await logEventFromContext(
			ctx,
			'aweber.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as AWeberOperationOutputs[Id];
	};
}
