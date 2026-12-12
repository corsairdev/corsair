import type { z } from 'zod';
import {
	millionphonesInputSchemas,
	millionphonesOutputSchemas,
} from './openapi-schema';
import type {
	MillionphonesOperationInputs,
	MillionphonesOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`tables.addRows.create`, `invoices.list`).

export type MillionphonesEndpointInputs = MillionphonesOperationInputs;
export type MillionphonesEndpointOutputs = MillionphonesOperationOutputs;

export type {
	MillionphonesJsonValue,
	MillionphonesOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MillionphonesEndpointInputSchemas =
	millionphonesInputSchemas as unknown as Readonly<
		Record<keyof MillionphonesEndpointInputs, z.ZodType>
	>;

export const MillionphonesEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	millionphonesOutputSchemas as unknown as Readonly<
		Record<keyof MillionphonesEndpointOutputs, z.ZodType>
	>;
