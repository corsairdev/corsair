import type { z } from 'zod';
import { billcomInputSchemas, billcomOutputSchemas } from './openapi-schema';
import type {
	BillcomOperationInputs,
	BillcomOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`spend.budgetMembers.delete`, `accountingClasses.archive`).

export type BillcomEndpointInputs = BillcomOperationInputs;
export type BillcomEndpointOutputs = BillcomOperationOutputs;

export type {
	BillcomJsonValue,
	BillcomOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BillcomEndpointInputSchemas =
	billcomInputSchemas as unknown as Readonly<
		Record<keyof BillcomEndpointInputs, z.ZodType>
	>;

export const BillcomEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	billcomOutputSchemas as unknown as Readonly<
		Record<keyof BillcomEndpointOutputs, z.ZodType>
	>;
