import type { z } from 'zod';
import { mercuryInputSchemas, mercuryOutputSchemas } from './openapi-schema';
import type {
	MercuryOperationInputs,
	MercuryOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type MercuryEndpointInputs = MercuryOperationInputs;
export type MercuryEndpointOutputs = MercuryOperationOutputs;

export type {
	MercuryJsonValue,
	MercuryOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MercuryEndpointInputSchemas =
	mercuryInputSchemas as unknown as Readonly<
		Record<keyof MercuryEndpointInputs, z.ZodType>
	>;

export const MercuryEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	mercuryOutputSchemas as unknown as Readonly<
		Record<keyof MercuryEndpointOutputs, z.ZodType>
	>;
