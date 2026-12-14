import type { z } from 'zod';
import { piapiInputSchemas, piapiOutputSchemas } from './openapi-schema';
import type {
	PiapiOperationInputs,
	PiapiOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Piapi operation name.

export type PiapiEndpointInputs = PiapiOperationInputs;
export type PiapiEndpointOutputs = PiapiOperationOutputs;

export type {
	PiapiJsonValue,
	PiapiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PiapiEndpointInputSchemas =
	piapiInputSchemas as unknown as Readonly<
		Record<keyof PiapiEndpointInputs, z.ZodType>
	>;

export const PiapiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	piapiOutputSchemas as unknown as Readonly<
		Record<keyof PiapiEndpointOutputs, z.ZodType>
	>;
