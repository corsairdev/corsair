import type { z } from 'zod';
import {
	highlevelInputSchemas,
	highlevelOutputSchemas,
} from './openapi-schema';
import type {
	HighLevelOperationInputs,
	HighLevelOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type HighLevelEndpointInputs = HighLevelOperationInputs;
export type HighLevelEndpointOutputs = HighLevelOperationOutputs;

export type {
	HighLevelJsonValue,
	HighLevelOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HighLevelEndpointInputSchemas =
	highlevelInputSchemas as unknown as Readonly<
		Record<keyof HighLevelEndpointInputs, z.ZodType>
	>;

export const HighLevelEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	highlevelOutputSchemas as unknown as Readonly<
		Record<keyof HighLevelEndpointOutputs, z.ZodType>
	>;
