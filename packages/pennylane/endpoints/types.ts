import type { z } from 'zod';
import {
	pennylaneInputSchemas,
	pennylaneOutputSchemas,
} from './openapi-schema';
import type {
	PennylaneOperationInputs,
	PennylaneOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`bankAccounts.get.create`, `invoices.list`).

export type PennylaneEndpointInputs = PennylaneOperationInputs;
export type PennylaneEndpointOutputs = PennylaneOperationOutputs;

export type {
	PennylaneJsonValue,
	PennylaneOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PennylaneEndpointInputSchemas =
	pennylaneInputSchemas as unknown as Readonly<
		Record<keyof PennylaneEndpointInputs, z.ZodType>
	>;

export const PennylaneEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pennylaneOutputSchemas as unknown as Readonly<
		Record<keyof PennylaneEndpointOutputs, z.ZodType>
	>;
