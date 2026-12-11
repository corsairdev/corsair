import type { z } from 'zod';
import {
	zohosheetInputSchemas,
	zohosheetOutputSchemas,
} from './openapi-schema';
import type {
	ZohoSheetOperationInputs,
	ZohoSheetOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoSheetEndpointInputs = ZohoSheetOperationInputs;
export type ZohoSheetEndpointOutputs = ZohoSheetOperationOutputs;

export type {
	ZohoSheetJsonValue,
	ZohoSheetOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoSheetEndpointInputSchemas =
	zohosheetInputSchemas as unknown as Readonly<
		Record<keyof ZohoSheetEndpointInputs, z.ZodType>
	>;

export const ZohoSheetEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohosheetOutputSchemas as unknown as Readonly<
		Record<keyof ZohoSheetEndpointOutputs, z.ZodType>
	>;
