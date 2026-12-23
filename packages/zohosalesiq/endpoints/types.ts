import type { z } from 'zod';
import {
	zohosalesiqInputSchemas,
	zohosalesiqOutputSchemas,
} from './openapi-schema';
import type {
	ZohoSalesIQOperationInputs,
	ZohoSalesIQOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoSalesIQEndpointInputs = ZohoSalesIQOperationInputs;
export type ZohoSalesIQEndpointOutputs = ZohoSalesIQOperationOutputs;

export type {
	ZohoSalesIQJsonValue,
	ZohoSalesIQOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoSalesIQEndpointInputSchemas =
	zohosalesiqInputSchemas as unknown as Readonly<
		Record<keyof ZohoSalesIQEndpointInputs, z.ZodType>
	>;

export const ZohoSalesIQEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohosalesiqOutputSchemas as unknown as Readonly<
		Record<keyof ZohoSalesIQEndpointOutputs, z.ZodType>
	>;
