import type { z } from 'zod';
import { keapInputSchemas, keapOutputSchemas } from './openapi-schema';
import type {
	KeapOperationInputs,
	KeapOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`affiliates.assignProductCommissionProgram`, `affiliates.assignSubscriptionCommissionProgram`).

export type KeapEndpointInputs = KeapOperationInputs;
export type KeapEndpointOutputs = KeapOperationOutputs;

export type {
	KeapJsonValue,
	KeapOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const KeapEndpointInputSchemas = keapInputSchemas as unknown as Readonly<
	Record<keyof KeapEndpointInputs, z.ZodType>
>;

export const KeapEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	keapOutputSchemas as unknown as Readonly<
		Record<keyof KeapEndpointOutputs, z.ZodType>
	>;
