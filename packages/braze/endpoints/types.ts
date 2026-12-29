import type { z } from 'zod';
import { brazeInputSchemas, brazeOutputSchemas } from './openapi-schema';
import type {
	BrazeOperationInputs,
	BrazeOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type BrazeEndpointInputs = BrazeOperationInputs;
export type BrazeEndpointOutputs = BrazeOperationOutputs;

export type {
	BrazeJsonValue,
	BrazeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BrazeEndpointInputSchemas =
	brazeInputSchemas as unknown as Readonly<
		Record<keyof BrazeEndpointInputs, z.ZodType>
	>;

export const BrazeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	brazeOutputSchemas as unknown as Readonly<
		Record<keyof BrazeEndpointOutputs, z.ZodType>
	>;
