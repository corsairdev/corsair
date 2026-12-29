import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';

import { sendRequest } from '../client';
import type { CompaniesHouseContext } from '../index';
import {
	companieshouseInputFields,
	companieshouseOperationFor,
	getCompaniesHouseInputSchema,
	getCompaniesHouseOutputSchema,
} from './openapi-schema';
import type {
	CompaniesHouseOperationId,
	CompaniesHouseOperationInputs,
	CompaniesHouseOperationOutputs,
} from './operation-types';

export function createCompaniesHouseOperation<
	Id extends CompaniesHouseOperationId,
>(
	id: Id,
): CorsairEndpoint<
	CompaniesHouseContext,
	CompaniesHouseOperationInputs[Id],
	CompaniesHouseOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = companieshouseOperationFor(id);
		const parsed = getCompaniesHouseInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for companieshouse ${id} (${parsed.error.issues[0]?.code})`,
			);
		const values = parsed.data;
		const path: Record<string, string> = {};
		// Each operation has its own parsed query fields. The transport serializes their values.
		const query: Record<string, unknown> = {};

		for (const field of companieshouseInputFields(id)) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'path') path[field.wire] = String(value);
			else if (field.in === 'query')
				query[field.wire] =
					Array.isArray(value) && field.join ? value.join(field.join) : value;
		}
		const raw = await sendRequest(ctx, {
			method: operation.method,
			url: operation.path,
			path,
			query,
		});
		const output = getCompaniesHouseOutputSchema(id).safeParse(raw);
		if (!output.success || raw === undefined)
			throw new Error(
				`CompaniesHouse ${id} response did not match its documented schema`,
			);
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'companieshouse.operation',
				{ operationId: id },
				'completed',
			);
		}

		return output.data as CompaniesHouseOperationOutputs[Id];
	};
}
