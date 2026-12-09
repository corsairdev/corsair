import type { z } from 'zod';
import { affinityInputSchemas, affinityOutputSchemas } from './openapi-schema';
import type {
	AffinityOperationInputs,
	AffinityOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`companies.fieldValues.batchUpdate`, `auth.getCurrentUser`).

export type AffinityEndpointInputs = AffinityOperationInputs;
export type AffinityEndpointOutputs = AffinityOperationOutputs;

export type {
	AffinityJsonValue,
	AffinityOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AffinityEndpointInputSchemas =
	affinityInputSchemas as unknown as Readonly<
		Record<keyof AffinityEndpointInputs, z.ZodType>
	>;

export const AffinityEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	affinityOutputSchemas as unknown as Readonly<
		Record<keyof AffinityEndpointOutputs, z.ZodType>
	>;
