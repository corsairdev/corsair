import type { z } from 'zod';
import {
	zohocalendarInputSchemas,
	zohocalendarOutputSchemas,
} from './openapi-schema';
import type {
	ZohoCalendarOperationInputs,
	ZohoCalendarOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoCalendarEndpointInputs = ZohoCalendarOperationInputs;
export type ZohoCalendarEndpointOutputs = ZohoCalendarOperationOutputs;

export type {
	ZohoCalendarJsonValue,
	ZohoCalendarOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoCalendarEndpointInputSchemas =
	zohocalendarInputSchemas as unknown as Readonly<
		Record<keyof ZohoCalendarEndpointInputs, z.ZodType>
	>;

export const ZohoCalendarEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohocalendarOutputSchemas as unknown as Readonly<
		Record<keyof ZohoCalendarEndpointOutputs, z.ZodType>
	>;
