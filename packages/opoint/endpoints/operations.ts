import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { ApiError } from 'corsair/http';
import type { OpointRequest } from '../client';
import { makeOpointRequest, withoutRequestData } from '../client';
import type { OpointContext } from '../index';
import { protectOpointOutput } from '../privacy';
import {
	getOpointInputSchema,
	getOpointOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	opointInputFields,
	opointOperationFor,
} from './openapi-schema';
import type {
	OpointOperationId,
	OpointOperationInputs,
	OpointOperationOutputs,
} from './operation-types';

export type OpointOperationEndpoint<Id extends OpointOperationId> =
	CorsairEndpoint<
		OpointContext,
		OpointOperationInputs[Id],
		OpointOperationOutputs[Id]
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
										opointInputFields(id)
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
 * The body of a route the spec documents without one, read as bytes:
 * nothing (or whitespace) and JSON both pass; anything else (a proxy page)
 * is an error, never a made-up success.
 */
// `unknown` because the value came from core's binary transport.
export function checkEmptyBody(id: string, value: unknown): void {
	if (!isBinaryResponse(value)) return;
	const text = new TextDecoder().decode(value.bytes);
	if (text.trim().length === 0) return;
	try {
		JSON.parse(text);
	} catch {
		// The body itself stays out of the message: it can hold user data.
		throw new Error(`Opoint ${id} answered with a body that is not JSON`);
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
export function createOpointOperation<Id extends OpointOperationId>(
	id: Id,
): OpointOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = opointOperationFor(id);
		const parsedInput = getOpointInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for opoint ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = opointInputFields(id);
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

		if (id === 'storedSearches.pull' && typeof query.to === 'number') {
			if (query.to > Math.floor(Date.now() / 1000))
				throw new Error('to must not be in the future');
			if (typeof query.from === 'number' && query.to < query.from)
				throw new Error('to must be after from');
			query.interval = 0;
		}
		if (id === 'safeFeeds.pull') query.doc_format = 'json';
		if (id === 'storedSearches.pull') query.format = 'json';
		const request: OpointRequest = {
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
		if (operation.response === 'empty') {
			// The spec documents no body, so the 2xx status is the answer; a body
			// that is neither empty nor JSON throws instead of counting as one.
			checkEmptyBody(id, await makeOpointRequest(ctx, request));
			response = { success: true };
		} else {
			const result = await makeOpointRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a Opoint answer.
			if (
				operation.method === 'GET' &&
				typeof result === 'string' &&
				/^\s*<(!doctype|html)/i.test(result)
			) {
				throw new Error(`Opoint ${id} answered with an HTML page, not JSON`);
			}
			if (operation.method === 'GET' && result === undefined) {
				throw new Error(`Opoint ${id} answered without a valid JSON body`);
			}
			if (id === 'safeFeeds.pull' || id === 'storedSearches.pull') {
				const feed = (
					result as { searchresult?: { errors?: unknown } } | undefined
				)?.searchresult;
				if (!feed) throw new Error('Opoint answered without a feed result');
				if (typeof feed.errors === 'string' && feed.errors) {
					const error = new ApiError(
						{ method: 'GET', url: operation.path, query },
						{
							url: operation.path,
							status: 400,
							statusText: '',
							ok: false,
							body: { message: feed.errors },
						},
						'Opoint feed rejected the request',
					);
					throw withoutRequestData(error, ctx.key);
				}
			}
			response = protectOpointOutput(result, ctx.key);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getOpointOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			if (operation.method !== 'GET') {
				throw new Error(
					`Opoint ${id} could not confirm the write result: response did not match its documented schema`,
				);
			}
			throw new Error(
				`Opoint ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as OpointOperationOutputs[Id];
	};
}
