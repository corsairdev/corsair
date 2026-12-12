import type { z } from 'zod';
import {
	livestormInputSchemas,
	livestormOutputSchemas,
} from './openapi-schema';
import type {
	LivestormOperationInputs,
	LivestormOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`events.addTag.create`, `invoices.list`).

export type LivestormEndpointInputs = LivestormOperationInputs;
export type LivestormEndpointOutputs = LivestormOperationOutputs;

export type {
	LivestormJsonValue,
	LivestormOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LivestormEndpointInputSchemas =
	livestormInputSchemas as unknown as Readonly<
		Record<keyof LivestormEndpointInputs, z.ZodType>
	>;

export const LivestormEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	livestormOutputSchemas as unknown as Readonly<
		Record<keyof LivestormEndpointOutputs, z.ZodType>
	>;
