import type { z } from 'zod';
import {
	honeycombInputSchemas,
	honeycombOutputSchemas,
} from './openapi-schema';
import type {
	HoneycombOperationInputs,
	HoneycombOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type HoneycombEndpointInputs = HoneycombOperationInputs;
export type HoneycombEndpointOutputs = HoneycombOperationOutputs;

export type {
	HoneycombJsonValue,
	HoneycombOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HoneycombEndpointInputSchemas =
	honeycombInputSchemas as unknown as Readonly<
		Record<keyof HoneycombEndpointInputs, z.ZodType>
	>;

export const HoneycombEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	honeycombOutputSchemas as unknown as Readonly<
		Record<keyof HoneycombEndpointOutputs, z.ZodType>
	>;
