import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse } from 'corsair/http';
import type { EspoCrmRequest } from '../client';
import { makeEspoCrmRequest } from '../client';
import type { EspoCrmContext } from '../index';
import { maskEspoCrmOutput } from '../privacy';
import {
	espocrmInputFields,
	espocrmOperationFor,
	getEspoCrmInputSchema,
	getEspoCrmOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	EspoCrmOperationId,
	EspoCrmOperationInputs,
	EspoCrmOperationOutputs,
} from './operation-types';

export type EspoCrmOperationEndpoint<Id extends EspoCrmOperationId> =
	CorsairEndpoint<
		EspoCrmContext,
		EspoCrmOperationInputs[Id],
		EspoCrmOperationOutputs[Id]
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
										espocrmInputFields(id)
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
export function createEspoCrmOperation<Id extends EspoCrmOperationId>(
	id: Id,
): EspoCrmOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = espocrmOperationFor(id);
		const parsedInput = getEspoCrmInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for espocrm ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = espocrmInputFields(id);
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
					query[field.wire] = value;
					break;
			}
		}

		if (id.endsWith('.link') || id.endsWith('.unlink')) {
			const { relatedId, relatedIds } = valid;
			if ((relatedId === undefined) === (relatedIds === undefined)) {
				throw new Error('Provide exactly one of relatedId or relatedIds');
			}
			if (relatedId !== undefined) valid.id = relatedId;
			else valid.ids = relatedIds;
			valid.relatedId = undefined;
			valid.relatedIds = undefined;
		}
		const request: EspoCrmRequest = {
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
		const result = maskEspoCrmOutput(await makeEspoCrmRequest(ctx, request));
		if (operation.response === 'empty') {
			const resultForEmpty =
				result === undefined || result === true
					? { success: true }
					: { success: true, raw: result };
			return resultForEmpty as unknown as EspoCrmOperationOutputs[Id];
		}
		if (result === undefined) {
			if (operation.method === 'GET')
				throw new Error('EspoCRM returned no readable response');
			return { ok: true } as unknown as EspoCrmOperationOutputs[Id];
		}
		const parsedOutput = getEspoCrmOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			if (operation.method !== 'GET')
				return {
					ok: true,
					raw: result,
				} as unknown as EspoCrmOperationOutputs[Id];
			throw new Error(
				'EspoCRM ' +
					id +
					' response did not match the schema: ' +
					describeIssues(id, parsedOutput.error.issues, 'output', 3),
			);
		}

		return parsedOutput.data as EspoCrmOperationOutputs[Id];
	};
}
