import type { CorsairEndpoint } from 'corsair/core';
import { makeCensusDataRequest } from '../client';
import type { CensusDataContext } from '../index';
import {
	censusdataInputFields,
	censusdataOperationFor,
	getCensusDataInputSchema,
	getCensusDataOutputSchema,
} from './openapi-schema';
import type {
	CensusDataOperationId,
	CensusDataOperationInputs,
	CensusDataOperationOutputs,
} from './operation-types';

export type CensusDataOperationEndpoint<Id extends CensusDataOperationId> =
	CorsairEndpoint<
		CensusDataContext,
		CensusDataOperationInputs[Id],
		CensusDataOperationOutputs[Id]
	>;

export function createCensusDataOperation<Id extends CensusDataOperationId>(
	id: Id,
): CensusDataOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = censusdataOperationFor(id);
		const parsed = getCensusDataInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) throw new Error(`Invalid input for CensusData ${id}.`);
		const query: Record<string, unknown> = {};
		const body: Record<string, unknown> = {};
		for (const field of censusdataInputFields(id)) {
			const value = parsed.data[field.name];
			if (value === undefined) continue;
			if (field.in === 'query') query[field.wire] = value;
			if (field.in === 'body') body[field.wire] = value;
		}
		const response = await makeCensusDataRequest(ctx.key, {
			method: operation.method,
			path: operation.path,
			query,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			...(operation.request === 'json' ? { body } : {}),
		});
		const output = getCensusDataOutputSchema(id).safeParse(response);
		if (!output.success)
			throw new Error(
				`CensusData ${id} response did not match its documented schema.`,
			);
		return output.data as CensusDataOperationOutputs[Id];
	};
}
