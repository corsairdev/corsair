import type { z } from 'zod';
import { polarInputSchemas, polarOutputSchemas } from './openapi-schema';
import type {
	PolarOperationInputs,
	PolarOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`benefitGrants.list`, `benefits.create`).

export type PolarEndpointInputs = PolarOperationInputs;
export type PolarEndpointOutputs = PolarOperationOutputs;

export type {
	PolarJsonValue,
	PolarOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PolarEndpointInputSchemas =
	polarInputSchemas as unknown as Readonly<
		Record<keyof PolarEndpointInputs, z.ZodType>
	>;

export const PolarEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	polarOutputSchemas as unknown as Readonly<
		Record<keyof PolarEndpointOutputs, z.ZodType>
	>;
