import type { z } from 'zod';
import { detrackInputSchemas, detrackOutputSchemas } from './openapi-schema';
import type {
	DetrackOperationInputs,
	DetrackOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Detrack operation name.

export type DetrackEndpointInputs = DetrackOperationInputs;
export type DetrackEndpointOutputs = DetrackOperationOutputs;

export type {
	DetrackJsonValue,
	DetrackOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DetrackEndpointInputSchemas =
	detrackInputSchemas as unknown as Readonly<
		Record<keyof DetrackEndpointInputs, z.ZodType>
	>;

export const DetrackEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	detrackOutputSchemas as unknown as Readonly<
		Record<keyof DetrackEndpointOutputs, z.ZodType>
	>;
