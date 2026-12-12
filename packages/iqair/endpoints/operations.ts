import type { CorsairEndpoint } from 'corsair/core';
import { makeIqairRequest, protectIqairOutput } from '../client';
import type { IqairContext } from '../index';
import {
	getIqairInputSchema,
	getIqairOutputSchema,
	iqairInputFields,
	iqairOperationFor,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	IqairOperationId,
	IqairOperationInputs,
	IqairOperationOutputs,
} from './operation-types';

export type IqairOperationEndpoint<Id extends IqairOperationId> =
	CorsairEndpoint<
		IqairContext,
		IqairOperationInputs[Id],
		IqairOperationOutputs[Id]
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
										iqairInputFields(id)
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

export function createIqairOperation<Id extends IqairOperationId>(
	id: Id,
): IqairOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = iqairOperationFor(id);
		const parsed = getIqairInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid input for AirVisual ${id}: ${describeIssues(id, parsed.error.issues, 'input', 5)}`,
			);
		}
		const query: Record<string, string | number> = {};
		for (const field of iqairInputFields(id)) {
			const value = parsed.data[field.name];
			if (typeof value === 'string' || typeof value === 'number')
				query[field.wire] = value;
		}
		if ((query.lat === undefined) !== (query.lon === undefined)) {
			throw new Error(
				'Provide lat and lon together, or omit both to use IP geolocation',
			);
		}
		const result = await makeIqairRequest(ctx.key, operation.path, query);
		const output = getIqairOutputSchema(id).safeParse(
			protectIqairOutput(result, ctx.key),
		);
		if (!output.success) {
			throw new Error(
				`AirVisual ${id} returned invalid data: ${describeIssues(id, output.error.issues, 'output', 3)}`,
			);
		}
		return output.data as IqairOperationOutputs[Id];
	};
}
