import type { z } from 'zod';
import {
	zohobillingInputSchemas,
	zohobillingOutputSchemas,
} from './openapi-schema';
import type {
	ZohoBillingOperationInputs,
	ZohoBillingOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoBillingEndpointInputs = ZohoBillingOperationInputs;
export type ZohoBillingEndpointOutputs = ZohoBillingOperationOutputs;

export type {
	ZohoBillingJsonValue,
	ZohoBillingOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoBillingEndpointInputSchemas =
	zohobillingInputSchemas as unknown as Readonly<
		Record<keyof ZohoBillingEndpointInputs, z.ZodType>
	>;

export const ZohoBillingEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohobillingOutputSchemas as unknown as Readonly<
		Record<keyof ZohoBillingEndpointOutputs, z.ZodType>
	>;
