import type { z } from 'zod';
import {
	squarespaceInputSchemas,
	squarespaceOutputSchemas,
} from './openapi-schema';
import type {
	SquarespaceOperationInputs,
	SquarespaceOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type SquarespaceEndpointInputs = SquarespaceOperationInputs;
export type SquarespaceEndpointOutputs = SquarespaceOperationOutputs;

export type {
	SquarespaceJsonValue,
	SquarespaceOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SquarespaceEndpointInputSchemas =
	squarespaceInputSchemas as unknown as Readonly<
		Record<keyof SquarespaceEndpointInputs, z.ZodType>
	>;

export const SquarespaceEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	squarespaceOutputSchemas as unknown as Readonly<
		Record<keyof SquarespaceEndpointOutputs, z.ZodType>
	>;
