import type { z } from 'zod';
import { finlightInputSchemas, finlightOutputSchemas } from './openapi-schema';
import type {
	FinlightOperationInputs,
	FinlightOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`articles.get.create`, `invoices.list`).

export type FinlightEndpointInputs = FinlightOperationInputs;
export type FinlightEndpointOutputs = FinlightOperationOutputs;

export type {
	FinlightJsonValue,
	FinlightOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FinlightEndpointInputSchemas =
	finlightInputSchemas as unknown as Readonly<
		Record<keyof FinlightEndpointInputs, z.ZodType>
	>;

export const FinlightEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	finlightOutputSchemas as unknown as Readonly<
		Record<keyof FinlightEndpointOutputs, z.ZodType>
	>;
