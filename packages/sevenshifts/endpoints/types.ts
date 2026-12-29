import type { z } from 'zod';
import {
	sevenshiftsInputSchemas,
	sevenshiftsOutputSchemas,
} from './openapi-schema';
import type {
	SevenshiftsOperationInputs,
	SevenshiftsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`assignments.list.create`, `invoices.list`).

export type SevenshiftsEndpointInputs = SevenshiftsOperationInputs;
export type SevenshiftsEndpointOutputs = SevenshiftsOperationOutputs;

export type {
	SevenshiftsJsonValue,
	SevenshiftsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SevenshiftsEndpointInputSchemas =
	sevenshiftsInputSchemas as unknown as Readonly<
		Record<keyof SevenshiftsEndpointInputs, z.ZodType>
	>;

export const SevenshiftsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sevenshiftsOutputSchemas as unknown as Readonly<
		Record<keyof SevenshiftsEndpointOutputs, z.ZodType>
	>;
