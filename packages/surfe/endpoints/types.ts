import type { z } from 'zod';
import { surfeInputSchemas, surfeOutputSchemas } from './openapi-schema';
import type {
	SurfeOperationInputs,
	SurfeOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`companies.getEnrichment.create`, `invoices.list`).

export type SurfeEndpointInputs = SurfeOperationInputs;
export type SurfeEndpointOutputs = SurfeOperationOutputs;

export type {
	SurfeJsonValue,
	SurfeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SurfeEndpointInputSchemas =
	surfeInputSchemas as unknown as Readonly<
		Record<keyof SurfeEndpointInputs, z.ZodType>
	>;

export const SurfeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	surfeOutputSchemas as unknown as Readonly<
		Record<keyof SurfeEndpointOutputs, z.ZodType>
	>;
