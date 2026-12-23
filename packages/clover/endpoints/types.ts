import type { z } from 'zod';
import { cloverInputSchemas, cloverOutputSchemas } from './openapi-schema';
import type {
	CloverOperationInputs,
	CloverOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CloverEndpointInputs = CloverOperationInputs;
export type CloverEndpointOutputs = CloverOperationOutputs;

export type {
	CloverJsonValue,
	CloverOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CloverEndpointInputSchemas =
	cloverInputSchemas as unknown as Readonly<
		Record<keyof CloverEndpointInputs, z.ZodType>
	>;

export const CloverEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	cloverOutputSchemas as unknown as Readonly<
		Record<keyof CloverEndpointOutputs, z.ZodType>
	>;
