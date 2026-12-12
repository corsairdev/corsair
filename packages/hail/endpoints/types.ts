import type { z } from 'zod';
import { hailInputSchemas, hailOutputSchemas } from './openapi-schema';
import type {
	HailOperationInputs,
	HailOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Hail operation name.

export type HailEndpointInputs = HailOperationInputs;
export type HailEndpointOutputs = HailOperationOutputs;

export type {
	HailJsonValue,
	HailOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HailEndpointInputSchemas = hailInputSchemas as unknown as Readonly<
	Record<keyof HailEndpointInputs, z.ZodType>
>;

export const HailEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	hailOutputSchemas as unknown as Readonly<
		Record<keyof HailEndpointOutputs, z.ZodType>
	>;
