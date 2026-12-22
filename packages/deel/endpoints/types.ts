import type { z } from 'zod';
import { deelInputSchemas, deelOutputSchemas } from './openapi-schema';
import type {
	DeelOperationInputs,
	DeelOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`adjustments.create`, `adjustments.delete`).

export type DeelEndpointInputs = DeelOperationInputs;
export type DeelEndpointOutputs = DeelOperationOutputs;

export type {
	DeelJsonValue,
	DeelOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DeelEndpointInputSchemas = deelInputSchemas as unknown as Readonly<
	Record<keyof DeelEndpointInputs, z.ZodType>
>;

export const DeelEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	deelOutputSchemas as unknown as Readonly<
		Record<keyof DeelEndpointOutputs, z.ZodType>
	>;
