import type { z } from 'zod';
import {
	trestleiqInputSchemas,
	trestleiqOutputSchemas,
} from './openapi-schema';
import type {
	TrestleiqOperationInputs,
	TrestleiqOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`addresses.findResidents.create`, `invoices.list`).

export type TrestleiqEndpointInputs = TrestleiqOperationInputs;
export type TrestleiqEndpointOutputs = TrestleiqOperationOutputs;

export type {
	TrestleiqJsonValue,
	TrestleiqOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TrestleiqEndpointInputSchemas =
	trestleiqInputSchemas as unknown as Readonly<
		Record<keyof TrestleiqEndpointInputs, z.ZodType>
	>;

export const TrestleiqEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	trestleiqOutputSchemas as unknown as Readonly<
		Record<keyof TrestleiqEndpointOutputs, z.ZodType>
	>;
