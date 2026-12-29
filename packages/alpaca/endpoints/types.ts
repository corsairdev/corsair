import type { z } from 'zod';
import { alpacaInputSchemas, alpacaOutputSchemas } from './openapi-schema';
import type {
	AlpacaOperationInputs,
	AlpacaOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name.

export type AlpacaEndpointInputs = AlpacaOperationInputs;
export type AlpacaEndpointOutputs = AlpacaOperationOutputs;

export type {
	AlpacaJsonValue,
	AlpacaOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AlpacaEndpointInputSchemas =
	alpacaInputSchemas as unknown as Readonly<
		Record<keyof AlpacaEndpointInputs, z.ZodType>
	>;

export const AlpacaEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	alpacaOutputSchemas as unknown as Readonly<
		Record<keyof AlpacaEndpointOutputs, z.ZodType>
	>;
