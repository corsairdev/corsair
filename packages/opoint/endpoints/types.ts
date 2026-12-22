import type { z } from 'zod';
import { opointInputSchemas, opointOutputSchemas } from './openapi-schema';
import type {
	OpointOperationInputs,
	OpointOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`safeFeeds.get.create`, `invoices.list`).

export type OpointEndpointInputs = OpointOperationInputs;
export type OpointEndpointOutputs = OpointOperationOutputs;

export type {
	OpointJsonValue,
	OpointOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const OpointEndpointInputSchemas =
	opointInputSchemas as unknown as Readonly<
		Record<keyof OpointEndpointInputs, z.ZodType>
	>;

export const OpointEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	opointOutputSchemas as unknown as Readonly<
		Record<keyof OpointEndpointOutputs, z.ZodType>
	>;
