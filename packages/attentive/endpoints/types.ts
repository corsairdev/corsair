import type { z } from 'zod';
import {
	attentiveInputSchemas,
	attentiveOutputSchemas,
} from './openapi-schema';
import type {
	AttentiveOperationInputs,
	AttentiveOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name.

export type AttentiveEndpointInputs = AttentiveOperationInputs;
export type AttentiveEndpointOutputs = AttentiveOperationOutputs;

export type {
	AttentiveJsonValue,
	AttentiveOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AttentiveEndpointInputSchemas =
	attentiveInputSchemas as unknown as Readonly<
		Record<keyof AttentiveEndpointInputs, z.ZodType>
	>;

export const AttentiveEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	attentiveOutputSchemas as unknown as Readonly<
		Record<keyof AttentiveEndpointOutputs, z.ZodType>
	>;
