import type { z } from 'zod';
import { finnhubInputSchemas, finnhubOutputSchemas } from './openapi-schema';
import type {
	FinnhubOperationInputs,
	FinnhubOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type FinnhubEndpointInputs = FinnhubOperationInputs;
export type FinnhubEndpointOutputs = FinnhubOperationOutputs;

export type {
	FinnhubJsonValue,
	FinnhubOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FinnhubEndpointInputSchemas =
	finnhubInputSchemas as unknown as Readonly<
		Record<keyof FinnhubEndpointInputs, z.ZodType>
	>;

export const FinnhubEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	finnhubOutputSchemas as unknown as Readonly<
		Record<keyof FinnhubEndpointOutputs, z.ZodType>
	>;
