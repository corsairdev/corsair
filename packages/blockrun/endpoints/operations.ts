import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import { toFileOutput } from 'corsair/http';
import type { BlockRunRequest } from '../client';
import { makeBlockRunRequest } from '../client';
import type { BlockRunContext } from '../index';
import {
	blockrunInputFields,
	blockrunOperationFor,
	getBlockRunInputSchema,
	getBlockRunOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	BlockRunOperationId,
	BlockRunOperationInputs,
	BlockRunOperationOutputs,
} from './operation-types';

export type BlockRunOperationEndpoint<Id extends BlockRunOperationId> =
	CorsairEndpoint<
		BlockRunContext,
		BlockRunOperationInputs[Id],
		BlockRunOperationOutputs[Id]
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
										blockrunInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: (issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

/** Check the content type and reject a proxy or login page posing as CSV. */
function isCsv(
	bytes: Uint8Array,
	contentType: string | null | undefined,
): boolean {
	const type = contentType?.split(';')[0]?.trim().toLowerCase();
	if (type !== 'text/csv' && type !== 'application/octet-stream') return false;
	const firstBytes = new TextDecoder()
		.decode(bytes.subarray(0, 1024))
		.trimStart();
	return !firstBytes.startsWith('<');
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
export function createBlockRunOperation<Id extends BlockRunOperationId>(
	id: Id,
): BlockRunOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = blockrunOperationFor(id);
		const parsedInput = getBlockRunInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for blockrun ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = blockrunInputFields(id);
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

		const flex =
			(id === 'chat.create' || id === 'responses.create') &&
			valid.service_tier === 'flex';
		const timeoutMs = flex ? 600_000 : operation.timeoutMs;
		const request: BlockRunRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(timeoutMs ? { timeoutMs } : {}),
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

		let response: unknown;
		if (operation.response === 'file') {
			request.responseType = 'binary';
			const binary = await makeBlockRunRequest(ctx, request);
			if (!isBinaryResponse(binary))
				throw new Error('BlockRun returned no file');
			if (!isCsv(binary.bytes, binary.contentType)) {
				throw new Error(`BlockRun ${id} answered without a file`);
			}
			response = toFileOutput(binary.bytes, binary.contentType, {
				filename: 'blockrun-usage.csv',
				text: true,
			});
		} else {
			const result = await makeBlockRunRequest(ctx, request);
			// Core hands back a non-JSON body as a string; an HTML page there is a
			// proxy or login page, never a BlockRun answer.
			if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
				throw new Error(`BlockRun ${id} answered with an HTML page, not JSON`);
			}
			if (result === undefined) {
				throw new Error(`BlockRun ${id} answered without a valid JSON body`);
			}
			response = result;
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getBlockRunOutputSchema(id).safeParse(response);
		if (!parsedOutput.success) {
			throw new Error(
				`BlockRun ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return parsedOutput.data as BlockRunOperationOutputs[Id];
	};
}
