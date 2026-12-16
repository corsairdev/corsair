import type { z } from 'zod';
import { fitbitInputSchemas, fitbitOutputSchemas } from './openapi-schema';
import type {
	FitbitOperationInputs,
	FitbitOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name.

export type FitbitEndpointInputs = FitbitOperationInputs;
export type FitbitEndpointOutputs = FitbitOperationOutputs;

export type {
	FitbitJsonValue,
	FitbitOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FitbitEndpointInputSchemas =
	fitbitInputSchemas as unknown as Readonly<
		Record<keyof FitbitEndpointInputs, z.ZodType>
	>;

export const FitbitEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	fitbitOutputSchemas as unknown as Readonly<
		Record<keyof FitbitEndpointOutputs, z.ZodType>
	>;
