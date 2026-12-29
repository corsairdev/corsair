import type { z } from 'zod';
import { finmoInputSchemas, finmoOutputSchemas } from './openapi-schema';
import type {
	FinmoOperationInputs,
	FinmoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`cardTokens.get.create`, `invoices.list`).

export type FinmoEndpointInputs = FinmoOperationInputs;
export type FinmoEndpointOutputs = FinmoOperationOutputs;

export type {
	FinmoJsonValue,
	FinmoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FinmoEndpointInputSchemas =
	finmoInputSchemas as unknown as Readonly<
		Record<keyof FinmoEndpointInputs, z.ZodType>
	>;

export const FinmoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	finmoOutputSchemas as unknown as Readonly<
		Record<keyof FinmoEndpointOutputs, z.ZodType>
	>;
