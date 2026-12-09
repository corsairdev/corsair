import type { z } from 'zod';
import { serpstatInputSchemas, serpstatOutputSchemas } from './openapi-schema';
import type {
	SerpstatOperationInputs,
	SerpstatOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`aiOverviews.getSummary`, `volumeChecker.getTaskStatus`).

export type SerpstatEndpointInputs = SerpstatOperationInputs;
export type SerpstatEndpointOutputs = SerpstatOperationOutputs;

export type {
	SerpstatJsonValue,
	SerpstatOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SerpstatEndpointInputSchemas =
	serpstatInputSchemas as unknown as Readonly<
		Record<keyof SerpstatEndpointInputs, z.ZodType>
	>;

export const SerpstatEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	serpstatOutputSchemas as unknown as Readonly<
		Record<keyof SerpstatEndpointOutputs, z.ZodType>
	>;
