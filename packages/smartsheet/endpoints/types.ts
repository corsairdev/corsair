import type { z } from 'zod';
import {
	smartsheetInputSchemas,
	smartsheetOutputSchemas,
} from './openapi-schema';
import type {
	SmartsheetOperationInputs,
	SmartsheetOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`alternateEmails.add.create`, `invoices.list`).

export type SmartsheetEndpointInputs = SmartsheetOperationInputs;
export type SmartsheetEndpointOutputs = SmartsheetOperationOutputs;

export type {
	SmartsheetJsonValue,
	SmartsheetOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SmartsheetEndpointInputSchemas =
	smartsheetInputSchemas as unknown as Readonly<
		Record<keyof SmartsheetEndpointInputs, z.ZodType>
	>;

export const SmartsheetEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	smartsheetOutputSchemas as unknown as Readonly<
		Record<keyof SmartsheetEndpointOutputs, z.ZodType>
	>;
