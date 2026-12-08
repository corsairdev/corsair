import type { z } from 'zod';
import { crispInputSchemas, crispOutputSchemas } from './openapi-schema';
import type {
	CrispOperationInputs,
	CrispOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CrispEndpointInputs = CrispOperationInputs;
export type CrispEndpointOutputs = CrispOperationOutputs;

export type {
	CrispJsonValue,
	CrispOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CrispEndpointInputSchemas =
	crispInputSchemas as unknown as Readonly<
		Record<keyof CrispEndpointInputs, z.ZodType>
	>;

export const CrispEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	crispOutputSchemas as unknown as Readonly<
		Record<keyof CrispEndpointOutputs, z.ZodType>
	>;
