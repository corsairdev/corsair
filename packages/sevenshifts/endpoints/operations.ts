import type { CorsairEndpoint } from 'corsair/core';
import type { SevenshiftsRequest } from '../client';
import { makeSevenshiftsRequest } from '../client';
import type { SevenshiftsContext } from '../index';
import { safeOutput } from '../privacy';
import {
	getSevenshiftsInputSchema,
	getSevenshiftsOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	sevenshiftsInputFields,
	sevenshiftsOperationFor,
} from './openapi-schema';
import type {
	SevenshiftsOperationId,
	SevenshiftsOperationInputs,
	SevenshiftsOperationOutputs,
} from './operation-types';

export type SevenshiftsOperationEndpoint<Id extends SevenshiftsOperationId> =
	CorsairEndpoint<
		SevenshiftsContext,
		SevenshiftsOperationInputs[Id],
		SevenshiftsOperationOutputs[Id]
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
										sevenshiftsInputFields(id)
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
export function createSevenshiftsOperation<Id extends SevenshiftsOperationId>(
	id: Id,
): SevenshiftsOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = sevenshiftsOperationFor(id);
		const parsedInput = getSevenshiftsInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for sevenshifts ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const fields = sevenshiftsInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const copies: Record<string, unknown> = {};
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
			if (value === null) {
				if (id === 'timePunches.list' && field.wire === 'deleted')
					query.deleted = 'null';
				continue;
			}
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					if (field.bodyCopy) copies[field.bodyCopy] = value;
					break;
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
				default:
					throw new Error('Unsupported 7shifts request field.');
			}
		}

		const request: SevenshiftsRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
		};
		// Fields the vendor sets itself never go back, even when the caller passes an object it read.
		for (const name of operation.serverSetFields ?? []) delete valid[name];
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = { ...copies };
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = operation.bodyField ? rawBody : body;
		}

		const reply = await makeSevenshiftsRequest(ctx.key, id, request);
		const bodyText =
			typeof reply.body === 'string'
				? reply.body.replaceAll(ctx.key, '[REDACTED]')
				: reply.body;
		const result = safeOutput(bodyText, ctx.key);
		if (operation.response === 'empty' && result === undefined)
			return { success: true } as unknown as SevenshiftsOperationOutputs[Id];
		const parsed = getSevenshiftsOutputSchema(id).safeParse(result);
		const badBody = typeof result === 'string' && /^\s*</.test(result);
		if (parsed.success && !badBody)
			return parsed.data as SevenshiftsOperationOutputs[Id];
		const consequence =
			operation.method === 'GET' ? '' : ' The write may already have applied.';
		if (result === undefined)
			throw new Error(
				`7shifts ${id} returned an empty response (HTTP ${reply.status}).${consequence}`,
			);
		throw new Error(
			`7shifts ${id} response did not match its documented schema (HTTP ${reply.status}).${consequence}`,
		);
	};
}
