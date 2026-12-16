import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { CirclebackRequest } from '../client';
import {
	baseUrlOf,
	makeCirclebackRequest,
	nextLinkCursor,
	transcriptRetryAfter,
} from '../client';
import type { CirclebackContext } from '../index';
import {
	circlebackInputFields,
	circlebackOperationFor,
	getCirclebackInputSchema,
	getCirclebackOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	CirclebackOperationId,
	CirclebackOperationInputs,
	CirclebackOperationOutputs,
} from './operation-types';

export type CirclebackOperationEndpoint<Id extends CirclebackOperationId> =
	CorsairEndpoint<
		CirclebackContext,
		CirclebackOperationInputs[Id],
		CirclebackOperationOutputs[Id]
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
										circlebackInputFields(id)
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

/** The longest next-page token passed back; anything longer is not one. */
const MAX_TRANSCRIPT_CURSOR_LENGTH = 200;

/**
 * The next-page token from a paging header: null when the header is missing
 * or blank (the last page). A value with spaces or non-ASCII characters, or
 * one too long to be a token, is an error rather than a last page, so a
 * broken header never reads as "no more events".
 */
export function nextCursorFrom(
	id: string,
	header: string,
	raw: string | null,
): string | null {
	if (raw === null) return null;
	const value = raw.trim();
	if (value.length === 0) return null;
	if (
		value.length > MAX_TRANSCRIPT_CURSOR_LENGTH ||
		!/^[\x21-\x7E]+$/.test(value)
	) {
		throw new Error(
			`Circleback ${id} sent a ${header} header that is not a token`,
		);
	}
	return value;
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createCirclebackOperation<Id extends CirclebackOperationId>(
	id: Id,
): CirclebackOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = circlebackOperationFor(id);
		const parsedInput = getCirclebackInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for circleback ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = circlebackInputFields(id);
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

		const request: CirclebackRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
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

		const { body: response, headers: responseHeaders } =
			await makeCirclebackRequest(ctx, request);
		const paging = operation.headerCursor;
		const cursorHeader = paging && responseHeaders.get(paging.header);
		const result = paging
			? {
					[paging.items]: response,
					nextCursor:
						paging.header === 'Link'
							? nextLinkCursor(
									cursorHeader ?? null,
									operation.path,
									baseUrlOf(ctx),
								)
							: nextCursorFrom(id, paging.header, cursorHeader ?? null),
					...(id === 'meetings.getTranscript'
						? { retryAfterSeconds: transcriptRetryAfter(responseHeaders) }
						: {}),
				}
			: response;
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Circleback answer.
		if (
			typeof response === 'string' &&
			/^\s*<(!doctype|html)/i.test(response)
		) {
			throw new Error(`Circleback ${id} answered with an HTML page, not JSON`);
		}
		if (response === undefined) {
			throw new Error(`Circleback ${id} answered without a valid JSON body`);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getCirclebackOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			throw new Error(
				`Circleback ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold meeting records: log only which operation ran.
		if (ctx.database)
			await logEventFromContext(
				ctx,
				'circleback.operation',
				{ operationId: id },
				'completed',
			);
		return parsedOutput.data as CirclebackOperationOutputs[Id];
	};
}
