import type { z } from 'zod';
import { gemInputSchemas, gemOutputSchemas } from './openapi-schema';
import type {
	GemOperationInputs,
	GemOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`applications.get.create`, `invoices.list`).

export type GemEndpointInputs = GemOperationInputs;
export type GemEndpointOutputs = GemOperationOutputs;

export type {
	GemJsonValue,
	GemOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GemEndpointInputSchemas = gemInputSchemas as unknown as Readonly<
	Record<keyof GemEndpointInputs, z.ZodType>
>;

export const GemEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	gemOutputSchemas as unknown as Readonly<
		Record<keyof GemEndpointOutputs, z.ZodType>
	>;
