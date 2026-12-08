import type { z } from 'zod';
import {
	pinterestInputSchemas,
	pinterestOutputSchemas,
} from './openapi-schema';
import type {
	PinterestOperationInputs,
	PinterestOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type PinterestEndpointInputs = PinterestOperationInputs;
export type PinterestEndpointOutputs = PinterestOperationOutputs;

export type {
	PinterestJsonValue,
	PinterestOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PinterestEndpointInputSchemas =
	pinterestInputSchemas as unknown as Readonly<
		Record<keyof PinterestEndpointInputs, z.ZodType>
	>;

export const PinterestEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pinterestOutputSchemas as unknown as Readonly<
		Record<keyof PinterestEndpointOutputs, z.ZodType>
	>;
