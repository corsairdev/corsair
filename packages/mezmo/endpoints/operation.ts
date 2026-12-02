import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ZodType } from 'zod';
import { makeMezmoRequest } from '../client';
import type { MezmoContext } from '../index';
import { MezmoOperationDefinitions } from './catalog';
import type {
	MezmoEndpointInputs,
	MezmoEndpointOutputs,
	MezmoJsonValue,
	MezmoOperationId,
} from './types';

type RequestParts = {
	path?: Record<string, string>;
	query?: Record<string, MezmoJsonValue>;
	body?: Record<string, MezmoJsonValue>;
};

// `unknown` because Zod maps are indexed by a generic operation key; narrow each validated input group before transport.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// `unknown` because endpoint arguments are generic data until recursively normalized for JSON transport.
function normalizeJsonValue(value: unknown): MezmoJsonValue | undefined {
	if (value === undefined) return undefined;
	if (
		typeof value === 'string' ||
		typeof value === 'number' ||
		typeof value === 'boolean' ||
		value === null
	)
		return value;
	if (Array.isArray(value)) {
		const result: MezmoJsonValue[] = [];
		for (const item of value) {
			const normalized = normalizeJsonValue(item);
			if (normalized === undefined)
				throw new TypeError('Expected JSON-compatible values');
			result.push(normalized);
		}
		return result;
	}
	if (!isRecord(value)) throw new TypeError('Expected JSON-compatible values');
	const result: Record<string, MezmoJsonValue> = {};
	for (const [key, field] of Object.entries(value)) {
		const normalized = normalizeJsonValue(field);
		if (normalized !== undefined) result[key] = normalized;
	}
	return result;
}

// `unknown` because a parsed optional group is retrieved from a generic object and must be checked before use.
function jsonRecord(
	value: unknown,
): Record<string, MezmoJsonValue> | undefined {
	if (value === undefined) return undefined;
	if (!isRecord(value)) throw new TypeError('Expected a JSON object');
	const result: Record<string, MezmoJsonValue> = {};
	for (const [key, field] of Object.entries(value)) {
		const normalized = normalizeJsonValue(field);
		if (normalized !== undefined) result[key] = normalized;
	}
	return result;
}

// `unknown` because path parameters are selected dynamically, then narrowed to the documented string contract.
function pathRecord(value: unknown): Record<string, string> | undefined {
	if (value === undefined) return undefined;
	if (!isRecord(value)) throw new TypeError('Expected a path parameter object');
	const result: Record<string, string> = {};
	for (const key of Object.keys(value)) {
		const field = value[key];
		if (typeof field !== 'string')
			throw new TypeError('Path parameters must be strings');
		result[key] = field;
	}
	return result;
}

// `unknown` because endpoint schemas are selected at runtime and their output still needs group-level narrowing.
function requestParts(value: unknown): RequestParts {
	if (!isRecord(value))
		throw new TypeError('Expected an endpoint argument object');
	return {
		path: pathRecord(value.path),
		query: jsonRecord(value.query),
		body: jsonRecord(value.body),
	};
}

export function createMezmoOperation<K extends MezmoOperationId>(
	id: K,
	inputSchema: ZodType<MezmoEndpointInputs[K]>,
	outputSchema: ZodType<MezmoEndpointOutputs[K]>,
): CorsairEndpoint<
	MezmoContext,
	MezmoEndpointInputs[K],
	MezmoEndpointOutputs[K]
> {
	return async (ctx, input) => {
		const parsedInput = inputSchema.parse(input);
		const parts = requestParts(parsedInput);
		const definition = MezmoOperationDefinitions[id];
		// `unknown` because the provider response is untrusted until the operation output schema parses it.
		const response: unknown = await makeMezmoRequest(definition.path, ctx.key, {
			method: definition.method,
			...(parts.path ? { path: parts.path } : {}),
			...(parts.query ? { query: parts.query } : {}),
			...(parts.body ? { body: parts.body } : {}),
			...(ctx.options.delegateAccountId
				? { delegateAccountId: ctx.options.delegateAccountId }
				: {}),
		});
		const parsedOutput = outputSchema.parse(response);

		// Never log API inputs or outputs; they may contain credentials, log content, account details, or personal data.
		await logEventFromContext(
			ctx,
			`mezmo.${id}`,
			{ operation: id },
			'completed',
		);
		return parsedOutput;
	};
}
