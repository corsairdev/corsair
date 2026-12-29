import type { z } from 'zod';
import { clioInputSchemas, clioOutputSchemas } from './openapi-schema';
import type {
	ClioOperationInputs,
	ClioOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`activities.create`, `activities.delete`).

export type ClioEndpointInputs = ClioOperationInputs;
export type ClioEndpointOutputs = ClioOperationOutputs;

export type {
	ClioJsonValue,
	ClioOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ClioEndpointInputSchemas = clioInputSchemas as unknown as Readonly<
	Record<keyof ClioEndpointInputs, z.ZodType>
>;

export const ClioEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	clioOutputSchemas as unknown as Readonly<
		Record<keyof ClioEndpointOutputs, z.ZodType>
	>;
