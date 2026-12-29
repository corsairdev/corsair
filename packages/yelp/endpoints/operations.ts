import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { makeYelpRequest } from '../client';
import type { YelpContext } from '../index';
import {
	getYelpInputSchema,
	getYelpOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	yelpInputFields,
	yelpOperationFor,
} from './openapi-schema';
import type {
	YelpOperationId,
	YelpOperationInputs,
	YelpOperationOutputs,
} from './operation-types';

export type YelpOperationEndpoint<Id extends YelpOperationId> = CorsairEndpoint<
	YelpContext,
	YelpOperationInputs[Id],
	YelpOperationOutputs[Id]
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
										yelpInputFields(id)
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

// `unknown` because a form value is a validated scalar, file, list or object.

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

export function createYelpOperation<Id extends YelpOperationId>(
	id: Id,
): YelpOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = yelpOperationFor(id);
		const parsed = getYelpInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid input for yelp ${id}: ${describeIssues(id, parsed.error.issues, 'input', 5)}`,
			);
		}
		const pathParameters: Record<string, string> = {};
		const query: Record<string, unknown> = {};
		for (const field of yelpInputFields(id)) {
			const value = parsed.data[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'path') pathParameters[field.wire] = String(value);
			if (field.in === 'query')
				query[field.wire] = queryValue(value, field.join);
		}
		const result = await makeYelpRequest(ctx, {
			method: 'GET',
			path: operation.path,
			pathParameters,
			query,
			singleAttempt: operation.singleAttempt,
		});
		const output = getYelpOutputSchema(id).safeParse(result);
		if (!output.success) {
			throw new Error(
				`Yelp ${id} response did not match its documented schema: ${describeIssues(id, output.error.issues, 'output', 3)}`,
			);
		}
		await logEventFromContext(
			ctx,
			'yelp.operation',
			{ operationId: id },
			'completed',
		);
		return output.data as YelpOperationOutputs[Id];
	};
}
