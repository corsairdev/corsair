import type { z } from 'zod';
import { ahaInputSchemas, ahaOutputSchemas } from './openapi-schema';
import type {
	AhaOperationInputs,
	AhaOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AhaEndpointInputs = AhaOperationInputs;
export type AhaEndpointOutputs = AhaOperationOutputs;

export type {
	AhaJsonValue,
	AhaOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AhaEndpointInputSchemas = ahaInputSchemas as unknown as Readonly<
	Record<keyof AhaEndpointInputs, z.ZodType>
>;

export const AhaEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	ahaOutputSchemas as unknown as Readonly<
		Record<keyof AhaEndpointOutputs, z.ZodType>
	>;
