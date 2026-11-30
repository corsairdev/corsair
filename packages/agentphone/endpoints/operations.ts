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

const utf8 = new TextDecoder('utf-8', { fatal: true });

function mediaType(reply: BinaryResponse): string | undefined {
	return reply.contentType?.split(';', 1)[0]?.trim().toLowerCase();
}

function decodeJson(
	id: string,
	reply: BinaryResponse,
	mode: 'json' | 'optional' | 'empty',
): unknown {
	let text: string;
	try {
		text = utf8.decode(reply.bytes);
	} catch {
		throw new Error(`AgentPhone ${id} response is not valid UTF-8`);
	}

	if (text.trim() === '') {
		if (mode !== 'json') return { success: true };
		throw new Error(`AgentPhone ${id} returned no JSON response`);
	}
	if (mode === 'empty') {
		throw new Error(`AgentPhone ${id} returned an unexpected response body`);
	}
	const mimeType = mediaType(reply);
	if (mimeType !== 'application/json' && !mimeType?.endsWith('+json')) {
		throw new Error(`AgentPhone ${id} response is not JSON`);
	}
	try {
		return JSON.parse(text);
	} catch {
		throw new Error(`AgentPhone ${id} response is not JSON`);
	}
}

async function replayTranscript(
	ctx: AgentPhoneContext,
	request: AgentPhoneRequest,
) {
	const call = decodeJson(
		'calls.get',
		await makeAgentPhoneRequest(ctx, {
			method: 'GET',
			path: agentphoneOperationFor('calls.get').path,
			pathParameters: request.pathParameters,
			headers: request.headers,
		}),
		'json',
	);
	const status =
		typeof call === 'object' && call !== null && 'status' in call
			? call.status
			: undefined;
	if (status !== 'completed' && status !== 'failed') {
		throw new Error(
			'AgentPhone transcript replay requires a finished call. Use calls.getTranscript for a snapshot.',
		);
	}

	const reply = await makeAgentPhoneRequest(ctx, {
		...request,
		headers: { ...request.headers, Accept: 'text/event-stream' },
	});
	if (mediaType(reply) !== 'text/event-stream') {
		throw new Error('AgentPhone returned an unexpected transcript format');
	}

	let text: string;
	try {
		text = utf8.decode(reply.bytes);
	} catch {
		throw new Error('AgentPhone transcript stream is not valid UTF-8');
	}
	// SSE dispatches a frame after a blank line. The last event field in a
	// frame wins and at least one data field is required for dispatch.
	const frames = text.replace(/\r\n?/g, '\n').split('\n\n');
	frames.pop();
	let ended = false;
	for (const frame of frames) {
		const lines = frame.split('\n');
		if (!lines.some((line) => line === 'data' || line.startsWith('data:')))
			continue;
		const event = lines
			.findLast((line) => line.startsWith('event:'))
			?.slice(6)
			.replace(/^ /, '');
		if (event === 'error')
			throw new Error('AgentPhone transcript stream reported an error');
		if (event === 'ended') ended = true;
	}
	if (!ended)
		throw new Error(
			'AgentPhone transcript stream closed before the ended event',
		);
	return { text, contentType: reply.contentType };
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
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.singleAttempt ? { singleAttempt: true } : {}),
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
			request.headers = {
				Accept: 'audio/*, application/octet-stream',
				...headers,
			};
			const binary = await makeAgentPhoneRequest(ctx, request);
			if (binary.bytes.byteLength === 0) {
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
			response = await replayTranscript(ctx, request);
		} else {
			const mode =
				operation.response === 'empty'
					? 'empty'
					: operation.emptyOk
						? 'optional'
						: 'json';
			response = decodeJson(
				id,
				await makeAgentPhoneRequest(ctx, request),
				mode,
			);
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
