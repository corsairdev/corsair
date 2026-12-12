import type { z } from 'zod';
import {
	firstbaseInputSchemas,
	firstbaseOutputSchemas,
} from './openapi-schema';
import type {
	FirstbaseOperationInputs,
	FirstbaseOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`bundles.archive.create`, `invoices.list`).

export type FirstbaseEndpointInputs = FirstbaseOperationInputs;
export type FirstbaseEndpointOutputs = FirstbaseOperationOutputs;

export type {
	FirstbaseJsonValue,
	FirstbaseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FirstbaseEndpointInputSchemas =
	firstbaseInputSchemas as unknown as Readonly<
		Record<keyof FirstbaseEndpointInputs, z.ZodType>
	>;

export const FirstbaseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	firstbaseOutputSchemas as unknown as Readonly<
		Record<keyof FirstbaseEndpointOutputs, z.ZodType>
	>;
