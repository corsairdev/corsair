import type { z } from 'zod';
import {
	harvestapiInputSchemas,
	harvestapiOutputSchemas,
} from './openapi-schema';
import type {
	HarvestapiOperationInputs,
	HarvestapiOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Harvestapi operation name.

export type HarvestapiEndpointInputs = HarvestapiOperationInputs;
export type HarvestapiEndpointOutputs = HarvestapiOperationOutputs;

export type {
	HarvestapiJsonValue,
	HarvestapiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HarvestapiEndpointInputSchemas =
	harvestapiInputSchemas as unknown as Readonly<
		Record<keyof HarvestapiEndpointInputs, z.ZodType>
	>;

export const HarvestapiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	harvestapiOutputSchemas as unknown as Readonly<
		Record<keyof HarvestapiEndpointOutputs, z.ZodType>
	>;
