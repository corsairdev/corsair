import type { z } from 'zod';
import {
	zohoanalyticsInputSchemas,
	zohoanalyticsOutputSchemas,
} from './openapi-schema';
import type {
	ZohoAnalyticsOperationInputs,
	ZohoAnalyticsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoAnalyticsEndpointInputs = ZohoAnalyticsOperationInputs;
export type ZohoAnalyticsEndpointOutputs = ZohoAnalyticsOperationOutputs;

export type {
	ZohoAnalyticsJsonValue,
	ZohoAnalyticsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoAnalyticsEndpointInputSchemas =
	zohoanalyticsInputSchemas as unknown as Readonly<
		Record<keyof ZohoAnalyticsEndpointInputs, z.ZodType>
	>;

export const ZohoAnalyticsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohoanalyticsOutputSchemas as unknown as Readonly<
		Record<keyof ZohoAnalyticsEndpointOutputs, z.ZodType>
	>;
