import type { z } from 'zod';
import {
	expensifyInputSchemas,
	expensifyOutputSchemas,
} from './openapi-schema';
import type {
	ExpensifyOperationInputs,
	ExpensifyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`cards.listDomain.create`, `invoices.list`).

export type ExpensifyEndpointInputs = ExpensifyOperationInputs;
export type ExpensifyEndpointOutputs = ExpensifyOperationOutputs;

export type {
	ExpensifyJsonValue,
	ExpensifyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ExpensifyEndpointInputSchemas =
	expensifyInputSchemas as unknown as Readonly<
		Record<keyof ExpensifyEndpointInputs, z.ZodType>
	>;

export const ExpensifyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	expensifyOutputSchemas as unknown as Readonly<
		Record<keyof ExpensifyEndpointOutputs, z.ZodType>
	>;
