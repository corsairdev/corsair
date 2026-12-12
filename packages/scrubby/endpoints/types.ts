import type { z } from 'zod';
import { scrubbyInputSchemas, scrubbyOutputSchemas } from './openapi-schema';
import type {
	ScrubbyOperationInputs,
	ScrubbyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`batches.getResults.create`, `invoices.list`).

export type ScrubbyEndpointInputs = ScrubbyOperationInputs;
export type ScrubbyEndpointOutputs = ScrubbyOperationOutputs;

export type {
	ScrubbyDeepFetchResultResponse,
	ScrubbyJsonValue,
	ScrubbyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ScrubbyEndpointInputSchemas =
	scrubbyInputSchemas as unknown as Readonly<
		Record<keyof ScrubbyEndpointInputs, z.ZodType>
	>;

export const ScrubbyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	scrubbyOutputSchemas as unknown as Readonly<
		Record<keyof ScrubbyEndpointOutputs, z.ZodType>
	>;
