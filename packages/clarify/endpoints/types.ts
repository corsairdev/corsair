import type { z } from 'zod';
import { clarifyInputSchemas, clarifyOutputSchemas } from './openapi-schema';
import type {
	ClarifyOperationInputs,
	ClarifyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`activities.list.create`, `invoices.list`).

export type ClarifyEndpointInputs = ClarifyOperationInputs;
export type ClarifyEndpointOutputs = ClarifyOperationOutputs;

export type {
	ClarifyJsonValue,
	ClarifyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ClarifyEndpointInputSchemas =
	clarifyInputSchemas as unknown as Readonly<
		Record<keyof ClarifyEndpointInputs, z.ZodType>
	>;

export const ClarifyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	clarifyOutputSchemas as unknown as Readonly<
		Record<keyof ClarifyEndpointOutputs, z.ZodType>
	>;
