import type { z } from 'zod';
import {
	exactonlineInputSchemas,
	exactonlineOutputSchemas,
} from './openapi-schema';
import type {
	ExactOnlineOperationInputs,
	ExactOnlineOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.create.create`, `invoices.list`).

export type ExactOnlineEndpointInputs = ExactOnlineOperationInputs;
export type ExactOnlineEndpointOutputs = ExactOnlineOperationOutputs;

export type {
	ExactOnlineJsonValue,
	ExactOnlineOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ExactOnlineEndpointInputSchemas =
	exactonlineInputSchemas as unknown as Readonly<
		Record<keyof ExactOnlineEndpointInputs, z.ZodType>
	>;

export const ExactOnlineEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	exactonlineOutputSchemas as unknown as Readonly<
		Record<keyof ExactOnlineEndpointOutputs, z.ZodType>
	>;
