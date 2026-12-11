import type { z } from 'zod';
import {
	zohoexpenseInputSchemas,
	zohoexpenseOutputSchemas,
} from './openapi-schema';
import type {
	ZohoExpenseOperationInputs,
	ZohoExpenseOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoExpenseEndpointInputs = ZohoExpenseOperationInputs;
export type ZohoExpenseEndpointOutputs = ZohoExpenseOperationOutputs;

export type {
	ZohoExpenseJsonValue,
	ZohoExpenseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoExpenseEndpointInputSchemas =
	zohoexpenseInputSchemas as unknown as Readonly<
		Record<keyof ZohoExpenseEndpointInputs, z.ZodType>
	>;

export const ZohoExpenseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohoexpenseOutputSchemas as unknown as Readonly<
		Record<keyof ZohoExpenseEndpointOutputs, z.ZodType>
	>;
