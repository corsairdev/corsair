import type { z } from 'zod';
import {
	cleverreachInputSchemas,
	cleverreachOutputSchemas,
} from './openapi-schema';
import type {
	CleverReachOperationInputs,
	CleverReachOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`attributes.create`, `attributes.list`).

export type CleverReachEndpointInputs = CleverReachOperationInputs;
export type CleverReachEndpointOutputs = CleverReachOperationOutputs;

export type {
	CleverReachJsonValue,
	CleverReachOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CleverReachEndpointInputSchemas =
	cleverreachInputSchemas as unknown as Readonly<
		Record<keyof CleverReachEndpointInputs, z.ZodType>
	>;

export const CleverReachEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	cleverreachOutputSchemas as unknown as Readonly<
		Record<keyof CleverReachEndpointOutputs, z.ZodType>
	>;
