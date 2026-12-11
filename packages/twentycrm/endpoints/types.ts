import type { z } from 'zod';
import {
	twentycrmInputSchemas,
	twentycrmOutputSchemas,
} from './openapi-schema';
import type {
	TwentyCrmOperationInputs,
	TwentyCrmOperationOutputs,
} from './operation-types';

// Input and output types keyed by operation name.

export type TwentyCrmEndpointInputs = TwentyCrmOperationInputs;
export type TwentyCrmEndpointOutputs = TwentyCrmOperationOutputs;

export type {
	TwentyCrmJsonValue,
	TwentyCrmOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TwentyCrmEndpointInputSchemas =
	twentycrmInputSchemas as unknown as Readonly<
		Record<keyof TwentyCrmEndpointInputs, z.ZodType>
	>;

export const TwentyCrmEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	twentycrmOutputSchemas as unknown as Readonly<
		Record<keyof TwentyCrmEndpointOutputs, z.ZodType>
	>;
