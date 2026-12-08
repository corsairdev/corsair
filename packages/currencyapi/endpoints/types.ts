import type { z } from 'zod';
import {
	currencyapiInputSchemas,
	currencyapiOutputSchemas,
} from './openapi-schema';
import type {
	CurrencyapiOperationInputs,
	CurrencyapiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`rates.getLatest`, `official.listSources`).

export type CurrencyapiEndpointInputs = CurrencyapiOperationInputs;
export type CurrencyapiEndpointOutputs = CurrencyapiOperationOutputs;

export type {
	CurrencyapiJsonValue,
	CurrencyapiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CurrencyapiEndpointInputSchemas =
	currencyapiInputSchemas as unknown as Readonly<
		Record<keyof CurrencyapiEndpointInputs, z.ZodType>
	>;

export const CurrencyapiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	currencyapiOutputSchemas as unknown as Readonly<
		Record<keyof CurrencyapiEndpointOutputs, z.ZodType>
	>;
