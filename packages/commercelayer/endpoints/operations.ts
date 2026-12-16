import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { CommercelayerRequest } from '../client';
import { makeCommercelayerRequest } from '../client';
import type { CommercelayerContext } from '../index';
import {
	commercelayerFieldsAt,
	commercelayerInputFields,
	commercelayerOperationFor,
	getCommercelayerInputSchema,
	getCommercelayerOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CommercelayerOperationId,
	CommercelayerOperationInputs,
	CommercelayerOperationOutputs,
} from './operation-types';

export type CommercelayerOperationEndpoint<
	Id extends CommercelayerOperationId,
> = CorsairEndpoint<
	CommercelayerContext,
	CommercelayerOperationInputs[Id],
	CommercelayerOperationOutputs[Id]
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
								? `this operation takes ${fields(commercelayerInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(commercelayerFieldsAt(id, issue.path, mode))}`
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
		throw new Error(
			`Commerce Layer ${id} answered with a body that is not JSON`,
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

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or the query string as the spec says, and everything else is the request body.
 */
export function createCommercelayerOperation<
	Id extends CommercelayerOperationId,
>(id: Id): CommercelayerOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = commercelayerOperationFor(id);
		const parsedInput = getCommercelayerInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for Commerce Layer ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = commercelayerInputFields(id);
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
					query[field.wire] = queryValue(value);
					break;
			}
		}

		const request: CommercelayerRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			// A route documented without a body is read as bytes: core turns both
			// an empty body and JSON it can't decode into `undefined`, and only
			// the second is an error.
			...(operation.response === 'empty'
				? { responseType: 'binary' as const }
				: operation.response === 'json' && operation.method === 'GET'
					? { requireJsonResponse: true }
					: {}),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		}

		// A write answered with a 2xx has landed: an answer of an unexpected shape is
		// returned as it came instead of thrown, so the agent doesn't send it again (Y90).
		const landed = operation.method !== 'GET';
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: any body there (JSON or not) means the route did
			// something other than documented, so a read throws instead of
			// counting as a success, and a write that landed hands it back.
			const raw = await makeCommercelayerRequest(ctx, request);
			// `unknown` because the body is untrusted until it is decoded.
			let answer: unknown;
			try {
				answer = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!landed) throw error;
				answer = isBinaryResponse(raw)
					? new TextDecoder().decode(raw.bytes).slice(0, 2000)
					: raw;
			}
			if (answer !== EMPTY && !landed) {
				throw new Error(
					`Commerce Layer ${id} answered with a body; the route is documented without one`,
				);
			}
			response =
				answer === EMPTY ? { success: true } : { success: true, body: answer };
		} else {
			// A JSON read requires a JSON body (requireJsonResponse): core throws
			// on anything else, a proxy's text or HTML page included. A write's
			// text answer comes back as it came (Y90).
			// `unknown` because the answer is untrusted until the output schema parses it.
			let result: unknown = await makeCommercelayerRequest(ctx, request).catch(
				(error: unknown) => {
					if (
						error instanceof Error &&
						error.message === 'Expected a valid JSON response'
					) {
						throw new Error(
							`Commerce Layer ${id} answered without a valid JSON body`,
						);
					}
					throw error;
				},
			);
			if (result === undefined) {
				if (!landed) {
					throw new Error(
						`Commerce Layer ${id} answered without a valid JSON body`,
					);
				}
				result = EMPTY;
			}
			response = result === EMPTY ? { success: true } : result;
		}

		// The output schema is built from the documented response; a read whose
		// body doesn't match it is an error, never replaced with a default.
		const parsedOutput = getCommercelayerOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (landed) {
				await logEventFromContext(
					ctx,
					'commercelayer.operation',
					{ operationId: id, unexpectedAnswer: true },
					'completed',
				);
				// The write landed: hand back the answer as it came (Y90).
				return response as CommercelayerOperationOutputs[Id];
			}
			throw new Error(
				`Commerce Layer ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold shopper names, emails, phone numbers, addresses, orders and payments: log only which operation ran.
		await logEventFromContext(
			ctx,
			'commercelayer.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as CommercelayerOperationOutputs[Id];
	};
}
