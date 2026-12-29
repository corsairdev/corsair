import type { z } from 'zod';
import { leewouInputSchemas, leewouOutputSchemas } from './openapi-schema';
import type {
	LeewouOperationInputs,
	LeewouOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`analyses.getJob.create`, `invoices.list`).

export type LeewouEndpointInputs = LeewouOperationInputs;
export type LeewouEndpointOutputs = LeewouOperationOutputs;

export type {
	LeewouJsonValue,
	LeewouOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LeewouEndpointInputSchemas =
	leewouInputSchemas as unknown as Readonly<
		Record<keyof LeewouEndpointInputs, z.ZodType>
	>;

export const LeewouEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	leewouOutputSchemas as unknown as Readonly<
		Record<keyof LeewouEndpointOutputs, z.ZodType>
	>;
