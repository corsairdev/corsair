import type { z } from 'zod';
import {
	zohobookingsInputSchemas,
	zohobookingsOutputSchemas,
} from './openapi-schema';
import type {
	ZohoBookingsOperationInputs,
	ZohoBookingsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoBookingsEndpointInputs = ZohoBookingsOperationInputs;
export type ZohoBookingsEndpointOutputs = ZohoBookingsOperationOutputs;

export type {
	ZohoBookingsJsonValue,
	ZohoBookingsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoBookingsEndpointInputSchemas =
	zohobookingsInputSchemas as unknown as Readonly<
		Record<keyof ZohoBookingsEndpointInputs, z.ZodType>
	>;

export const ZohoBookingsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohobookingsOutputSchemas as unknown as Readonly<
		Record<keyof ZohoBookingsEndpointOutputs, z.ZodType>
	>;
