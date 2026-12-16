import type { z } from 'zod';
import {
	accuweatherInputSchemas,
	accuweatherOutputSchemas,
} from './openapi-schema';
import type {
	AccuweatherOperationInputs,
	AccuweatherOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AccuweatherEndpointInputs = AccuweatherOperationInputs;
export type AccuweatherEndpointOutputs = AccuweatherOperationOutputs;

export type {
	AccuweatherJsonValue,
	AccuweatherOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AccuweatherEndpointInputSchemas =
	accuweatherInputSchemas as unknown as Readonly<
		Record<keyof AccuweatherEndpointInputs, z.ZodType>
	>;

export const AccuweatherEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	accuweatherOutputSchemas as unknown as Readonly<
		Record<keyof AccuweatherEndpointOutputs, z.ZodType>
	>;
