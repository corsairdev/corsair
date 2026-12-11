import type { z } from 'zod';
import { holdedInputSchemas, holdedOutputSchemas } from './openapi-schema';
import type {
	HoldedOperationInputs,
	HoldedOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.deleteAccountUser.create`, `invoices.list`).

export type HoldedEndpointInputs = HoldedOperationInputs;
export type HoldedEndpointOutputs = HoldedOperationOutputs;

export type {
	HoldedJsonValue,
	HoldedOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HoldedEndpointInputSchemas =
	holdedInputSchemas as unknown as Readonly<
		Record<keyof HoldedEndpointInputs, z.ZodType>
	>;

export const HoldedEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	holdedOutputSchemas as unknown as Readonly<
		Record<keyof HoldedEndpointOutputs, z.ZodType>
	>;
