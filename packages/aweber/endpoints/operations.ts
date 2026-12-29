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

/**
 * The input without `custom_fields`: its keys name the account's fields,
 * not a subscriber's data (Y49).
 */
function withoutCustomFields(data: object): object {
	const { custom_fields: _names, ...rest } = data as Record<string, unknown>;
	return rest;
}

/** A 2xx body as text (an undocumented answer), when it came back as bytes. */
// `unknown` because the value is whatever core's transport returned.
function bodyText(value: unknown): unknown {
	return isBinaryResponse(value)
		? new TextDecoder().decode(value.bytes)
		: value;
}

/**
 * What a write AWeber accepted (2xx) returns when the answer isn't the
 * documented one: done, why, and the answer as it came (long text cut).
 */
// `unknown` because the answer is whatever AWeber sent.
export function landedWrite(id: string, problem: string, answer: unknown) {
	return {
		done: true,
		note: `AWeber accepted ${id} (2xx), but ${problem}. It has happened: don't send it again.`,
		answer:
			typeof answer === 'string' && answer.length > 2000
				? `${answer.slice(0, 2000)}...`
				: (answer ?? null),
	};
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
			// Custom field names are the names the account gave its fields: the agent
			// needs them to fix a call, so they stay in a reason; their values are
			// still scrubbed (Y49).
			sensitive: customerMapKeys(
				operation.input,
				withoutCustomFields(parsedInput.data),
			),
			plain: [
				...aweberPlainValues(id),
				// Defaults the plugin filled in are not the caller's (Y98).
				...filledDefaults(input, parsedInput.data),
			],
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
		// A write AWeber answered with a 2xx has happened: an answer in a shape
		// the reference doesn't describe comes back as it is, with a note, never
		// as an error that would make the agent send it again (Y90). A read with
		// such an answer is an error.
		const wrote = operation.method !== 'GET';
		let landed: string | undefined;
		// Set for an empty 2xx on a JSON route: its answer is `{ success: true }` (Y105).
		let emptyAnswer = false;
		if (AWEBER_LOCATION_OPERATIONS.has(id)) {
			// The 201/202 body is empty; the record's URL is in `Location`.
			// Read as bytes: core puts the header in the body's place, so only the
			// header comes back as text, never a body that looks like a URL.
			const location = await makeAWeberRequest(ctx, {
				...request,
				responseType: 'binary',
				responseHeader: 'Location',
			});
			if (typeof location === 'string' && /^https:\/\//.test(location)) {
				response = { location };
			} else {
				response = bodyText(location);
				landed = 'it sent no `Location` header naming the record';
			}
		} else if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer. A body
			// is still read: on a read it means the route did something other than
			// documented, so it throws.
			const raw = await makeAWeberRequest(ctx, request);
			// `unknown` because the body is whatever AWeber sent.
			let answer: unknown;
			try {
				answer = decodeMaybeEmpty(id, raw);
			} catch (error) {
				if (!wrote) throw error;
				answer = bodyText(raw);
			}
			if (answer === EMPTY) {
				response = { success: true };
			} else if (wrote) {
				response = answer;
				landed = 'it answered with a body; the route is documented without one';
			} else {
				throw new Error(
					`AWeber ${id} answered with a body; the route is documented without one`,
				);
			}
		} else {
			const result = await makeAWeberRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a AWeber answer.
			const html =
				typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result);
			// An empty 2xx (a 204, or a 200 with no body) is success on every
			// route (Y105). Core reads an empty body, and JSON it can't parse, as
			// `undefined`; AWeber's JSON answers parse.
			emptyAnswer = result === undefined || result === '';
			if (html) {
				const problem = 'it answered with an HTML page, not JSON';
				if (!wrote) throw new Error(`AWeber ${id}: ${problem}`);
				landed = problem;
			}
			response = emptyAnswer ? { success: true } : result;
		}

		if (landed === undefined && !emptyAnswer) {
			// The output schema is built from the documented response; a read whose
			// body doesn't match it is an error, never replaced with a default.
			const parsedOutput = getAWeberOutputSchema(id).safeParse(response);
			if (parsedOutput.success) {
				response = parsedOutput.data;
			} else if (wrote) {
				landed = `its answer did not match the documented schema (${describeIssues(id, parsedOutput.error.issues, 'output', 3)})`;
			} else {
				throw new Error(
					`AWeber ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
				);
			}
		}

		// Inputs and results hold subscriber emails, names, IP addresses, locations and activity: log only which operation ran.
		await logEventFromContext(
			ctx,
			'aweber.operation',
			{ operationId: id },
			'completed',
		);
		if (landed === undefined) return response as AWeberOperationOutputs[Id];
		// A route documented without a body still says `success: true`. The
		// note is not the documented shape (Y90), so the cast goes through unknown.
		const note = landedWrite(id, landed, response);
		return (operation.response === 'empty'
			? { success: true, ...note }
			: note) as unknown as AWeberOperationOutputs[Id];
	};
}
