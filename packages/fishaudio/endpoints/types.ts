import type { z } from 'zod';
import {
	fishaudioInputSchemas,
	fishaudioOutputSchemas,
} from './openapi-schema';
import type {
	FishaudioOperationInputs,
	FishaudioOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type FishaudioEndpointInputs = FishaudioOperationInputs;
export type FishaudioEndpointOutputs = FishaudioOperationOutputs;

export type {
	FishaudioJsonValue,
	FishaudioOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FishaudioEndpointInputSchemas =
	fishaudioInputSchemas as unknown as Readonly<
		Record<keyof FishaudioEndpointInputs, z.ZodType>
	>;

export const FishaudioEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	fishaudioOutputSchemas as unknown as Readonly<
		Record<keyof FishaudioEndpointOutputs, z.ZodType>
	>;
