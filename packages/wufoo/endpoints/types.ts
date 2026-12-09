import type { z } from 'zod';
import { wufooInputSchemas, wufooOutputSchemas } from './openapi-schema';
import type {
	WufooOperationInputs,
	WufooOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`entries.count.create`, `invoices.list`).

export type WufooEndpointInputs = WufooOperationInputs;
export type WufooEndpointOutputs = WufooOperationOutputs;

export type {
	WufooJsonValue,
	WufooOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const WufooEndpointInputSchemas =
	wufooInputSchemas as unknown as Readonly<
		Record<keyof WufooEndpointInputs, z.ZodType>
	>;

export const WufooEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	wufooOutputSchemas as unknown as Readonly<
		Record<keyof WufooEndpointOutputs, z.ZodType>
	>;
