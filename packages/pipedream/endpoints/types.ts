import type { z } from 'zod';
import {
	pipedreamInputSchemas,
	pipedreamOutputSchemas,
} from './openapi-schema';
import type {
	PipedreamOperationInputs,
	PipedreamOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.create`, `accounts.delete`).

export type PipedreamEndpointInputs = PipedreamOperationInputs;
export type PipedreamEndpointOutputs = PipedreamOperationOutputs;

export type {
	PipedreamJsonValue,
	PipedreamOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PipedreamEndpointInputSchemas =
	pipedreamInputSchemas as unknown as Readonly<
		Record<keyof PipedreamEndpointInputs, z.ZodType>
	>;

export const PipedreamEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pipedreamOutputSchemas as unknown as Readonly<
		Record<keyof PipedreamEndpointOutputs, z.ZodType>
	>;
