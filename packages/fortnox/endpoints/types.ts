import type { z } from 'zod';
import { fortnoxInputSchemas, fortnoxOutputSchemas } from './openapi-schema';
import type {
	FortnoxOperationInputs,
	FortnoxOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.delete.create`, `invoices.list`).

export type FortnoxEndpointInputs = FortnoxOperationInputs;
export type FortnoxEndpointOutputs = FortnoxOperationOutputs;

export type {
	FortnoxJsonValue,
	FortnoxOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FortnoxEndpointInputSchemas =
	fortnoxInputSchemas as unknown as Readonly<
		Record<keyof FortnoxEndpointInputs, z.ZodType>
	>;

export const FortnoxEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	fortnoxOutputSchemas as unknown as Readonly<
		Record<keyof FortnoxEndpointOutputs, z.ZodType>
	>;
