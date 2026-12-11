import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { SendsparkRequest } from '../client';
import { makeSendsparkRequest } from '../client';
import type { SendsparkContext } from '../index';
import { maskSendsparkOutput } from '../privacy';
import {
	getSendsparkInputSchema,
	getSendsparkWireOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	sendsparkInputFields,
	sendsparkOperationFor,
} from './openapi-schema';
import type {
	SendsparkOperationId,
	SendsparkOperationInputs,
	SendsparkOperationOutputs,
} from './operation-types';

export type SendsparkOperationEndpoint<Id extends SendsparkOperationId> =
	CorsairEndpoint<
		SendsparkContext,
		SendsparkOperationInputs[Id],
		SendsparkOperationOutputs[Id]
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
										sendsparkInputFields(id)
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
export function createSendsparkOperation<Id extends SendsparkOperationId>(
	id: Id,
): SendsparkOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = sendsparkOperationFor(id);
		if (
			id === 'prospects.addBulk' &&
			typeof input === 'object' &&
			input !== null &&
			'prospectList' in input &&
			Array.isArray(input.prospectList) &&
			input.prospectList.length > 10_000
		)
			throw new Error(
				'Invalid input for Sendspark: prospectList supports up to 10000 entries',
			);
		const parsedInput = getSendsparkInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for sendspark ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = sendsparkInputFields(id);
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

		const request: SendsparkRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route documented without a body is read as bytes: core turns both
			// an empty body and JSON it can't decode into `undefined`, and only
			// the second is an error.
			...(operation.response === 'empty'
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

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (
			id === 'transcripts.get' &&
			(query.format === 'vtt' || query.format === 'srt')
		) {
			const format = query.format;
			const contentType =
				format === 'vtt' ? 'text/vtt' : 'application/x-subrip';
			request.responseType = 'binary';
			request.headers = { ...headers, Accept: contentType };
			const data = await makeSendsparkRequest(ctx, request);
			if (!isBinaryResponse(data) || data.bytes.length === 0) {
				throw new Error('Sendspark returned an empty transcript');
			}
			const type = data.contentType?.split(';')[0]?.toLowerCase();
			const text = new TextDecoder()
				.decode(data.bytes.subarray(0, 1024))
				.trimStart();
			const valid =
				format === 'vtt'
					? /^WEBVTT(?:[ \t]|\r?\n|$)/.test(text)
					: /^\d+\r?\n\d{2}:\d{2}:\d{2},\d{3} +--> +\d{2}:\d{2}:\d{2},\d{3}/.test(
							text,
						);
			if (
				!valid ||
				(type !== contentType && type !== 'application/octet-stream')
			) {
				throw new Error('Sendspark returned an unexpected subtitle format');
			}
			return toFileOutput(data.bytes, contentType, {
				filename: `sendspark-transcript.${format}`,
				text: true,
			}) as SendsparkOperationOutputs[Id];
		}
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer; a body
			// that is neither empty nor JSON throws instead of counting as one.
			const result = await makeSendsparkRequest(ctx, request);
			if (!isBinaryResponse(result))
				throw new Error('Sendspark returned an unexpected transport response');
			const returned = new TextDecoder().decode(result.bytes).trim();
			if (returned) {
				// A nonempty response cannot confirm a documented no-content
				// mutation. Preserve uncertainty without repeating the write.
				return {
					success: true,
					unconfirmedResponse: true,
				} as SendsparkOperationOutputs[Id];
			}
			response = { success: true };
		} else {
			const result = await makeSendsparkRequest(ctx, request);
			if (result === undefined)
				return { success: true } as SendsparkOperationOutputs[Id];
			if (
				operation.method === 'GET' &&
				(result === null || typeof result === 'string')
			) {
				throw new Error(`Sendspark ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const masked = maskSendsparkOutput(response);
		const parsedOutput = getSendsparkWireOutputSchema(id).safeParse(masked);
		if (!parsedOutput.success && operation.method === 'GET') {
			throw new Error(
				`Sendspark ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return (
			parsedOutput.success
				? parsedOutput.data
				: {
						success: true,
						...(typeof masked === 'object' && masked !== null
							? { rawResponse: masked }
							: { unconfirmedResponse: true }),
					}
		) as SendsparkOperationOutputs[Id];
	};
}
