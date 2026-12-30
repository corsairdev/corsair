import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { ProductlaneContext } from '..';
import { makeProductlaneRequest } from '../client';
import type { ProductlaneOperationDefinition } from './types';

// `unknown` because selected query values come from the parsed endpoint-specific object.
function projectQuery(
	input: Record<string, unknown>,
	keys: readonly string[],
): Record<string, string | number | boolean | undefined> | undefined {
	if (keys.length === 0) return undefined;
	const query: Record<string, string | number | boolean | undefined> = {};
	for (const key of keys) {
		const value = input[key];
		if (value === undefined) continue;
		if (
			typeof value !== 'string' &&
			typeof value !== 'number' &&
			typeof value !== 'boolean'
		)
			throw new TypeError(`Productlane query parameter ${key} must be scalar`);
		query[key] = value;
	}
	return query;
}

// `unknown` is required because JSON bodies contain endpoint-specific nested values already checked by the strict input schema.
function projectBody(
	input: Record<string, unknown>,
	keys: readonly string[],
): Record<string, unknown> {
	const body: Record<string, unknown> = {};
	for (const key of keys) {
		const value = input[key];
		if (value !== undefined) body[key] = value;
	}
	return body;
}

// `unknown` in the input record constraint represents schema-selected JSON values before query/body projection.
export function createProductlaneEndpoint<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	definition: ProductlaneOperationDefinition<I, O>,
): CorsairEndpoint<ProductlaneContext, z.output<I>, z.output<O>> {
	return async (ctx, input) => {
		const validatedInput = definition.input.parse(input);
		const path = definition.path.replace(
			/\{([^}]+)\}/g,
			(_match, key: string) => {
				const value = validatedInput[key];
				if (typeof value !== 'string' && typeof value !== 'number')
					throw new TypeError(`Missing Productlane path parameter ${key}`);
				return encodeURIComponent(String(value));
			},
		);
		const response = await makeProductlaneRequest(path, ctx.key, {
			method: definition.method,
			query: projectQuery(validatedInput, definition.queryKeys),
			...(definition.hasBody
				? { body: projectBody(validatedInput, definition.bodyKeys) }
				: {}),
		});
		const output = definition.output.parse(response);
		await logEventFromContext(
			ctx,
			definition.operationId,
			{ status: 'completed' },
			'completed',
		);
		return output;
	};
}
