import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';

import { sendRequest } from '../client';
import type { CoinGeckoContext } from '../index';
import {
	coingeckoInputFields,
	coingeckoOperationFor,
	getCoinGeckoInputSchema,
	getCoinGeckoOutputSchema,
} from './openapi-schema';
import type {
	CoinGeckoOperationId,
	CoinGeckoOperationInputs,
	CoinGeckoOperationOutputs,
} from './operation-types';

export function createCoinGeckoOperation<Id extends CoinGeckoOperationId>(
	id: Id,
): CorsairEndpoint<
	CoinGeckoContext,
	CoinGeckoOperationInputs[Id],
	CoinGeckoOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = coingeckoOperationFor(id);
		const parsed = getCoinGeckoInputSchema(id).safeParse(input ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid input for coingecko ${id} (${parsed.error.issues[0]?.code})`,
			);
		const values = parsed.data;
		const path: Record<string, string> = {};
		// The manifest selects the query fields at runtime. Their validated values can be strings, numbers or booleans.
		const query: Record<string, unknown> = {};

		for (const field of coingeckoInputFields(id)) {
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
		const output = getCoinGeckoOutputSchema(id).safeParse(raw);
		if (!output.success || raw === undefined)
			throw new Error(
				`CoinGecko ${id} response did not match its documented schema`,
			);
		if (ctx.database) {
			await logEventFromContext(
				ctx,
				'coingecko.operation',
				{ operationId: id },
				'completed',
			);
		}

		return output.data as CoinGeckoOperationOutputs[Id];
	};
}
