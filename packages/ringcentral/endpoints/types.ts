import type { z } from 'zod';
import {
	ringcentralInputSchemas,
	ringcentralOutputSchemas,
} from './openapi-schema';
import type {
	RingCentralOperationInputs,
	RingCentralOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.get`, `account.getBusinessAddress`).

export type RingCentralEndpointInputs = RingCentralOperationInputs;
export type RingCentralEndpointOutputs = RingCentralOperationOutputs;

export type {
	RingCentralJsonValue,
	RingCentralOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const RingCentralEndpointInputSchemas =
	ringcentralInputSchemas as unknown as Readonly<
		Record<keyof RingCentralEndpointInputs, z.ZodType>
	>;

export const RingCentralEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	ringcentralOutputSchemas as unknown as Readonly<
		Record<keyof RingCentralEndpointOutputs, z.ZodType>
	>;
