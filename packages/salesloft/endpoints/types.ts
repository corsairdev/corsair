import type { z } from 'zod';
import {
	salesloftInputSchemas,
	salesloftOutputSchemas,
} from './openapi-schema';
import type {
	SalesloftOperationInputs,
	SalesloftOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accountStages.get`, `accountStages.list`).

export type SalesloftEndpointInputs = SalesloftOperationInputs;
export type SalesloftEndpointOutputs = SalesloftOperationOutputs;

export type {
	SalesloftJsonValue,
	SalesloftOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SalesloftEndpointInputSchemas =
	salesloftInputSchemas as unknown as Readonly<
		Record<keyof SalesloftEndpointInputs, z.ZodType>
	>;

export const SalesloftEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	salesloftOutputSchemas as unknown as Readonly<
		Record<keyof SalesloftEndpointOutputs, z.ZodType>
	>;
