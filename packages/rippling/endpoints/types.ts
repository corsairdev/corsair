import type { z } from 'zod';
import { ripplingInputSchemas, ripplingOutputSchemas } from './openapi-schema';
import type {
	RipplingOperationInputs,
	RipplingOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`activityLog.get`, `activityLog.list`).

export type RipplingEndpointInputs = RipplingOperationInputs;
export type RipplingEndpointOutputs = RipplingOperationOutputs;

export type {
	RipplingJsonValue,
	RipplingOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const RipplingEndpointInputSchemas =
	ripplingInputSchemas as unknown as Readonly<
		Record<keyof RipplingEndpointInputs, z.ZodType>
	>;

export const RipplingEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	ripplingOutputSchemas as unknown as Readonly<
		Record<keyof RipplingEndpointOutputs, z.ZodType>
	>;
