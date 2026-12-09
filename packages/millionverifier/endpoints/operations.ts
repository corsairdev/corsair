import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { MillionVerifierRequest } from '../client';
import {
	makeMillionVerifierRequest,
	uploadCells,
	uploadFileFrom,
} from '../client';
import type { MillionVerifierContext } from '../index';
import {
	customerMapKeys,
	getMillionVerifierInputSchema,
	getMillionVerifierOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	millionverifierInputFields,
	millionverifierOperationFor,
} from './openapi-schema';
import type {
	MillionVerifierOperationId,
	MillionVerifierOperationInputs,
	MillionVerifierOperationOutputs,
} from './operation-types';

export type MillionVerifierOperationEndpoint<
	Id extends MillionVerifierOperationId,
> = CorsairEndpoint<
	MillionVerifierContext,
	MillionVerifierOperationInputs[Id],
	MillionVerifierOperationOutputs[Id]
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
										millionverifierInputFields(id)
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
export function createMillionVerifierOperation<
	Id extends MillionVerifierOperationId,
>(id: Id): MillionVerifierOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = millionverifierOperationFor(id);
		const parsedInput = getMillionVerifierInputSchema(id).safeParse(
			input ?? {},
		);
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for millionverifier ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = millionverifierInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		const request: MillionVerifierRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (id === 'files.upload') {
			// Sent as the multipart file MillionVerifier documents; its name and
			// every cell (not only the emails) are scrubbed from errors like any
			// value sent.
			const upload = uploadFileFrom(
				body as Parameters<typeof uploadFileFrom>[0],
			);
			request.upload = upload;
			request.sensitive = [
				...(request.sensitive ?? []),
				upload.fileName,
				...uploadCells(upload.text),
			];
		} else if (operation.request === 'json') {
			request.body = body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'text') {
			request.responseType = 'binary';
			request.headers = {
				Accept: 'text/plain, text/markdown, */*',
				...headers,
			};
			const binary = await makeMillionVerifierRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('MillionVerifier returned no body');
			// A text route answers text; an HTML page is a proxy or login page.
			const type = (binary.contentType ?? '').toLowerCase();
			// The report comes as application/octet-stream CSV.
			const textual =
				(type.startsWith('text/') && !type.startsWith('text/html')) ||
				type.startsWith('application/octet-stream') ||
				type.startsWith('application/csv');
			if (!textual) {
				throw new Error(
					`MillionVerifier ${id} answered with ${type || 'no content type'}, not text`,
				);
			}
			response = {
				text: new TextDecoder().decode(binary.bytes),
				contentType: binary.contentType ?? null,
			};
		} else {
			let result = await makeMillionVerifierRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a MillionVerifier answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(
					`MillionVerifier ${id} answered with an HTML page, not JSON`,
				);
			}
			if (result === undefined) {
				throw new Error(
					`MillionVerifier ${id} answered without a valid JSON body`,
				);
			}
			response = result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getMillionVerifierOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`MillionVerifier ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold email addresses and their verification results: log only which operation ran.
		await logEventFromContext(
			ctx,
			'millionverifier.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as MillionVerifierOperationOutputs[Id];
	};
}
