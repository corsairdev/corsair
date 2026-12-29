import type { z } from 'zod';
import { jazzhrInputSchemas, jazzhrOutputSchemas } from './openapi-schema';
import type {
	JazzhrOperationInputs,
	JazzhrOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`activities.get.create`, `invoices.list`).

export type JazzhrEndpointInputs = JazzhrOperationInputs;
export type JazzhrEndpointOutputs = JazzhrOperationOutputs;

export type {
	JazzhrJsonValue,
	JazzhrOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const JazzhrEndpointInputSchemas =
	jazzhrInputSchemas as unknown as Readonly<
		Record<keyof JazzhrEndpointInputs, z.ZodType>
	>;

export const JazzhrEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	jazzhrOutputSchemas as unknown as Readonly<
		Record<keyof JazzhrEndpointOutputs, z.ZodType>
	>;
