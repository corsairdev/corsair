import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { NationBuilderRequest } from '../client';
import { makeNationBuilderRequest } from '../client';
import type { NationBuilderContext } from '../index';
import { maskNationBuilderOutput } from '../privacy';
import {
	getNationBuilderInputSchema,
	getNationBuilderOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	nationbuilderInputFields,
	nationbuilderOperationFor,
} from './openapi-schema';
import type {
	NationBuilderOperationId,
	NationBuilderOperationInputs,
	NationBuilderOperationOutputs,
} from './operation-types';

export type NationBuilderOperationEndpoint<
	Id extends NationBuilderOperationId,
> = CorsairEndpoint<
	NationBuilderContext,
	NationBuilderOperationInputs[Id],
	NationBuilderOperationOutputs[Id]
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
										nationbuilderInputFields(id)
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
export // `unknown` because the value came from core's binary transport.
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
export function createNationBuilderOperation<
	Id extends NationBuilderOperationId,
>(id: Id): NationBuilderOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = nationbuilderOperationFor(id);
		const parsedInput = getNationBuilderInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for nationbuilder ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = nationbuilderInputFields(id);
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

		const request: NationBuilderRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			// A route documented without a body is read as bytes: core turns both

			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		const data = valid.data;
		if (
			typeof data === 'object' &&
			data !== null &&
			'id' in data &&
			pathParameters.id !== undefined &&
			data.id !== pathParameters.id
		) {
			throw new Error('NationBuilder data.id must match the path id');
		}
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		const raw = await makeNationBuilderRequest(ctx, request);
		const process =
			id === 'lists.tag' ||
			id === 'lists.untag' ||
			id === 'lists.addSignups' ||
			id === 'lists.removeSignups';
		const result = maskNationBuilderOutput(raw, process);
		if (operation.response === 'empty')
			return { success: true } as unknown as NationBuilderOperationOutputs[Id];
		if (result === undefined) {
			if (operation.method === 'GET')
				throw new Error('NationBuilder returned no readable response');
			return { ok: true } as unknown as NationBuilderOperationOutputs[Id];
		}
		const parsedOutput = getNationBuilderOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			if (operation.method !== 'GET')
				return {
					ok: true,
					raw: result,
				} as unknown as NationBuilderOperationOutputs[Id];
			throw new Error(
				'NationBuilder ' +
					id +
					' response did not match the schema: ' +
					describeIssues(id, parsedOutput.error.issues, 'output', 3),
			);
		}

		return parsedOutput.data as NationBuilderOperationOutputs[Id];
	};
}
