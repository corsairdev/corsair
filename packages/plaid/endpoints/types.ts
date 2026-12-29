import type { z } from 'zod';
import { plaidInputSchemas, plaidOutputSchemas } from './openapi-schema';
import type {
	PlaidOperationInputs,
	PlaidOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type PlaidEndpointInputs = PlaidOperationInputs;
export type PlaidEndpointOutputs = PlaidOperationOutputs;

export type {
	PlaidJsonValue,
	PlaidOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PlaidEndpointInputSchemas =
	plaidInputSchemas as unknown as Readonly<
		Record<keyof PlaidEndpointInputs, z.ZodType>
	>;

export const PlaidEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	plaidOutputSchemas as unknown as Readonly<
		Record<keyof PlaidEndpointOutputs, z.ZodType>
	>;
