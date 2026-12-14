import type { z } from 'zod';
import { wiseInputSchemas, wiseOutputSchemas } from './openapi-schema';
import type {
	WiseOperationInputs,
	WiseOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type WiseEndpointInputs = WiseOperationInputs;
export type WiseEndpointOutputs = WiseOperationOutputs;

export type {
	WiseJsonValue,
	WiseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const WiseEndpointInputSchemas = wiseInputSchemas as unknown as Readonly<
	Record<keyof WiseEndpointInputs, z.ZodType>
>;

export const WiseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	wiseOutputSchemas as unknown as Readonly<
		Record<keyof WiseEndpointOutputs, z.ZodType>
	>;
