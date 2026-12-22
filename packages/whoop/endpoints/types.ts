import type { z } from 'zod';
import { whoopInputSchemas, whoopOutputSchemas } from './openapi-schema';
import type {
	WhoopOperationInputs,
	WhoopOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name.

export type WhoopEndpointInputs = WhoopOperationInputs;
export type WhoopEndpointOutputs = WhoopOperationOutputs;

export type {
	WhoopJsonValue,
	WhoopOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const WhoopEndpointInputSchemas =
	whoopInputSchemas as unknown as Readonly<
		Record<keyof WhoopEndpointInputs, z.ZodType>
	>;

export const WhoopEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	whoopOutputSchemas as unknown as Readonly<
		Record<keyof WhoopEndpointOutputs, z.ZodType>
	>;
