import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { getDatagma } from '../client';
import type { DatagmaContext } from '../index';
import {
	datagmaInputFields,
	datagmaOperationFor,
	getDatagmaInputSchema,
	getDatagmaOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	DatagmaOperationId,
	DatagmaOperationInputs,
	DatagmaOperationOutputs,
} from './operation-types';

export function createDatagmaOperation<Id extends DatagmaOperationId>(
	id: Id,
): CorsairEndpoint<
	DatagmaContext,
	DatagmaOperationInputs[Id],
	DatagmaOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = datagmaOperationFor(id);
		const result = getDatagmaInputSchema(id).safeParse(input ?? {});
		if (!result.success) {
			throw new Error(
				`Invalid input for Datagma ${id}: ${result.error.issues.map((issue) => maskedIssuePath(id, issue.path, 'input') || 'request input').join(', ')}`,
			);
		}
		const values = result.data;

		const query = new URLSearchParams();
		for (const field of datagmaInputFields(id)) {
			const value = values[field.name];
			if (value === undefined || value === null) continue;
			query.append(field.wire, String(value));
		}
		const output = await getDatagma(ctx.key, operation.path, query, values);
		const parsed = getDatagmaOutputSchema(id).safeParse(output);
		if (!parsed.success) {
			throw new Error(
				`Invalid response for Datagma ${id}: ${parsed.error.issues.map((issue) => maskedIssuePath(id, issue.path, 'output') || 'response body').join(', ')}`,
			);
		}
		await logEventFromContext(
			ctx,
			'datagma.operation',
			{ operationId: id },
			'completed',
		);
		return parsed.data as DatagmaOperationOutputs[Id];
	};
}
