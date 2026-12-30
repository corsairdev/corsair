import type { z } from 'zod';
import {
	amazingmarvinInputSchemas,
	amazingmarvinOutputSchemas,
} from './openapi-schema';
import type {
	AmazingMarvinOperationInputs,
	AmazingMarvinOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.get.create`, `invoices.list`).

export type AmazingMarvinEndpointInputs = AmazingMarvinOperationInputs;
export type AmazingMarvinEndpointOutputs = AmazingMarvinOperationOutputs;

export type {
	AmazingMarvinJsonValue,
	AmazingMarvinOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AmazingMarvinEndpointInputSchemas =
	amazingmarvinInputSchemas as unknown as Readonly<
		Record<keyof AmazingMarvinEndpointInputs, z.ZodType>
	>;

export const AmazingMarvinEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	amazingmarvinOutputSchemas as unknown as Readonly<
		Record<keyof AmazingMarvinEndpointOutputs, z.ZodType>
	>;
