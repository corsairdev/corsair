import type { z } from 'zod';
import { flatfileInputSchemas, flatfileOutputSchemas } from './openapi-schema';
import type {
	FlatfileOperationInputs,
	FlatfileOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`environments.delete.create`, `invoices.list`).

export type FlatfileEndpointInputs = FlatfileOperationInputs;
export type FlatfileEndpointOutputs = FlatfileOperationOutputs;

export type {
	FlatfileJsonValue,
	FlatfileOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FlatfileEndpointInputSchemas =
	flatfileInputSchemas as unknown as Readonly<
		Record<keyof FlatfileEndpointInputs, z.ZodType>
	>;

export const FlatfileEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	flatfileOutputSchemas as unknown as Readonly<
		Record<keyof FlatfileEndpointOutputs, z.ZodType>
	>;
