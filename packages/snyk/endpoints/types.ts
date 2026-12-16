import type { z } from 'zod';
import { snykInputSchemas, snykOutputSchemas } from './openapi-schema';
import type {
	SnykOperationInputs,
	SnykOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`cloud.environments.create`, `aiBoms.create`).

export type SnykEndpointInputs = SnykOperationInputs;
export type SnykEndpointOutputs = SnykOperationOutputs;

export type {
	SnykJsonValue,
	SnykOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SnykEndpointInputSchemas = snykInputSchemas as unknown as Readonly<
	Record<keyof SnykEndpointInputs, z.ZodType>
>;

export const SnykEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	snykOutputSchemas as unknown as Readonly<
		Record<keyof SnykEndpointOutputs, z.ZodType>
	>;
