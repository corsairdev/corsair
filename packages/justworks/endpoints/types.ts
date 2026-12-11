import type { z } from 'zod';
import {
	justworksInputSchemas,
	justworksOutputSchemas,
} from './openapi-schema';
import type {
	JustworksOperationInputs,
	JustworksOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Justworks operation name.

export type JustworksEndpointInputs = JustworksOperationInputs;
export type JustworksEndpointOutputs = JustworksOperationOutputs;

export type {
	JustworksJsonValue,
	JustworksOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const JustworksEndpointInputSchemas =
	justworksInputSchemas as unknown as Readonly<
		Record<keyof JustworksEndpointInputs, z.ZodType>
	>;

export const JustworksEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	justworksOutputSchemas as unknown as Readonly<
		Record<keyof JustworksEndpointOutputs, z.ZodType>
	>;
