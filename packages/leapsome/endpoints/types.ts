import type { z } from 'zod';
import { leapsomeInputSchemas, leapsomeOutputSchemas } from './openapi-schema';
import type {
	LeapsomeOperationInputs,
	LeapsomeOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`documents.upload.create`, `invoices.list`).

export type LeapsomeEndpointInputs = LeapsomeOperationInputs;
export type LeapsomeEndpointOutputs = LeapsomeOperationOutputs;

export type {
	LeapsomeJsonValue,
	LeapsomeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LeapsomeEndpointInputSchemas =
	leapsomeInputSchemas as unknown as Readonly<
		Record<keyof LeapsomeEndpointInputs, z.ZodType>
	>;

export const LeapsomeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	leapsomeOutputSchemas as unknown as Readonly<
		Record<keyof LeapsomeEndpointOutputs, z.ZodType>
	>;
