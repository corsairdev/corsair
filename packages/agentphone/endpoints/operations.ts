import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { AgentPhoneRequest } from '../client';
import { makeAgentPhoneRequest } from '../client';
import type { AgentPhoneContext } from '../index';
import {
	agentphoneInputFields,
	agentphoneOperationFor,
	customerMapKeys,
	getAgentPhoneInputSchema,
	getAgentPhoneOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AgentPhoneOperationId,
	AgentPhoneOperationInputs,
	AgentPhoneOperationOutputs,
} from './operation-types';

export type AgentPhoneOperationEndpoint<Id extends AgentPhoneOperationId> =
	CorsairEndpoint<
		AgentPhoneContext,
		AgentPhoneOperationInputs[Id],
		AgentPhoneOperationOutputs[Id]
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
										agentphoneInputFields(id)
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

const AUDIO_EXTENSIONS: Record<string, string> = {
	'audio/mpeg': 'mp3',
	'audio/wav': 'wav',
	'audio/x-wav': 'wav',
	'audio/ogg': 'ogg',
	'audio/webm': 'webm',
	'audio/mp4': 'm4a',
};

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
		throw new Error(`AgentPhone ${id} answered with a body that is not JSON`);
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
export function createAgentPhoneOperation<Id extends AgentPhoneOperationId>(
	id: Id,
): AgentPhoneOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = agentphoneOperationFor(id);
		const parsedInput = getAgentPhoneInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for agentphone ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = agentphoneInputFields(id);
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

		const request: AgentPhoneRequest = {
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
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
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

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			request.headers = {
				Accept: 'audio/*, application/octet-stream',
				...headers,
			};
			const binary = await makeAgentPhoneRequest(ctx, request);
			if (!isBinaryResponse(binary) || binary.bytes.byteLength === 0) {
				throw new Error('AgentPhone returned an empty recording');
			}
			const type =
				binary.contentType?.split(';')[0]?.trim().toLowerCase() ?? '';
			if (!type.startsWith('audio/') && type !== 'application/octet-stream') {
				throw new Error('AgentPhone returned an unexpected recording format');
			}
			const extension = AUDIO_EXTENSIONS[type];
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: extension
					? `agentphone-recording.${extension}`
					: 'agentphone-recording',
			});
		} else if (operation.response === 'text') {
			request.responseType = 'binary';
			request.headers = { Accept: 'text/event-stream', ...headers };
			const binary = await makeAgentPhoneRequest(ctx, request);
			if (
				!isBinaryResponse(binary) ||
				!binary.contentType?.toLowerCase().startsWith('text/event-stream')
			) {
				throw new Error('AgentPhone returned an unexpected transcript format');
			}
			const text = new TextDecoder().decode(binary.bytes);
			if (/^event:[ \t]*error[ \t]*\r?$/m.test(text)) {
				throw new Error('AgentPhone transcript stream reported an error');
			}
			response = { text, contentType: binary.contentType };
		} else if (operation.response === 'empty') {
			decodeMaybeEmpty(id, await makeAgentPhoneRequest(ctx, request));
			response = { success: true };
		} else {
			let result = await makeAgentPhoneRequest(ctx, request);
			if (result === undefined && !operation.emptyOk)
				throw new Error(`AgentPhone ${id} returned no JSON response`);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a AgentPhone answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`AgentPhone ${id} answered with an HTML page, not JSON`,
				);
			}
			if (operation.emptyOk) {
				result = decodeMaybeEmpty(id, result);
			}
			response = result === EMPTY ? { success: true } : result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getAgentPhoneOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`AgentPhone ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'agentphone.operation',
				{ operationId: id },
				'completed',
			);
		}
		return parsedOutput.data as AgentPhoneOperationOutputs[Id];
	};
}
