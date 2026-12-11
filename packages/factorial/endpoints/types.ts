import type { z } from 'zod';
import {
	factorialInputSchemas,
	factorialOutputSchemas,
} from './openapi-schema';
import type {
	FactorialOperationInputs,
	FactorialOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Factorial operation name.

export type FactorialEndpointInputs = FactorialOperationInputs;
export type FactorialEndpointOutputs = FactorialOperationOutputs;

export type {
	FactorialJsonValue,
	FactorialOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FactorialEndpointInputSchemas =
	factorialInputSchemas as unknown as Readonly<
		Record<keyof FactorialEndpointInputs, z.ZodType>
	>;

export const FactorialEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	factorialOutputSchemas as unknown as Readonly<
		Record<keyof FactorialEndpointOutputs, z.ZodType>
	>;
