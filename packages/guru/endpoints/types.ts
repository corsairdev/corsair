import type { z } from 'zod';
import { guruInputSchemas, guruOutputSchemas } from './openapi-schema';
import type {
	GuruOperationInputs,
	GuruOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`analytics.list.create`, `invoices.list`).

export type GuruEndpointInputs = GuruOperationInputs;
export type GuruEndpointOutputs = GuruOperationOutputs;

export type {
	GuruJsonValue,
	GuruOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GuruEndpointInputSchemas = guruInputSchemas as unknown as Readonly<
	Record<keyof GuruEndpointInputs, z.ZodType>
>;

export const GuruEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	guruOutputSchemas as unknown as Readonly<
		Record<keyof GuruEndpointOutputs, z.ZodType>
	>;
