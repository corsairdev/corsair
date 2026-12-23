import type { z } from 'zod';
import { halopsaInputSchemas, halopsaOutputSchemas } from './openapi-schema';
import type {
	HaloPSAOperationInputs,
	HaloPSAOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`actions.createOrUpdate`, `actions.delete`).

export type HaloPSAEndpointInputs = HaloPSAOperationInputs;
export type HaloPSAEndpointOutputs = HaloPSAOperationOutputs;

export type {
	HaloPSAJsonValue,
	HaloPSAOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HaloPSAEndpointInputSchemas =
	halopsaInputSchemas as unknown as Readonly<
		Record<keyof HaloPSAEndpointInputs, z.ZodType>
	>;

export const HaloPSAEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	halopsaOutputSchemas as unknown as Readonly<
		Record<keyof HaloPSAEndpointOutputs, z.ZodType>
	>;
