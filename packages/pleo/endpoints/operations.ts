import type { CorsairEndpoint } from 'corsair/core';
import { downloadPublicFile, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import type { PleoRequest } from '../client';
import { makePleoRequest } from '../client';
import type { PleoContext } from '../index';
import { protectPleoOutput } from '../privacy';
import {
	getPleoInputSchema,
	getPleoOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	pleoInputFields,
	pleoOperationFor,
} from './openapi-schema';
import type {
	PleoOperationId,
	PleoOperationInputs,
	PleoOperationOutputs,
} from './operation-types';

export type PleoOperationEndpoint<Id extends PleoOperationId> = CorsairEndpoint<
	PleoContext,
	PleoOperationInputs[Id],
	PleoOperationOutputs[Id]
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
										pleoInputFields(id)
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

const receiptResponse = z.object({
	data: z.object({ url: z.url({ protocol: /^https$/ }) }),
});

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
export function createPleoOperation<Id extends PleoOperationId>(
	id: Id,
): PleoOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = pleoOperationFor(id);
		const parsedInput = getPleoInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for pleo ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = pleoInputFields(id);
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
			if (field.in === 'path' && field.bodyCopy) valid[field.bodyCopy] = value;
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

		const request: PleoRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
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

		const { status, body: received } = await makePleoRequest(ctx, request);
		const sanitized =
			typeof received === 'string' ? undefined : protectPleoOutput(received);
		const completed = {
			success: true,
			status,
			...(sanitized === undefined ? {} : { body: sanitized }),
		};
		let response: unknown = sanitized;
		if (id === 'receipts.download' && received !== undefined) {
			const { data } = receiptResponse.parse(received);
			const file = await downloadPublicFile(data.url);
			response = toFileOutput(file.bytes, file.contentType, {
				filename: file.filename,
			});
		}
		const schema = getPleoOutputSchema(id);
		if (received === undefined || operation.response === 'empty') {
			response = completed;
		}
		const parsedOutput = schema.safeParse(response);
		if (!parsedOutput.success && operation.method === 'GET') {
			throw new Error(
				`Pleo ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		return (
			parsedOutput.success ? parsedOutput.data : completed
		) as PleoOperationOutputs[Id];
	};
}
