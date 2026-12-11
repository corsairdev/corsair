import type { z } from 'zod';
import { heyreachInputSchemas, heyreachOutputSchemas } from './openapi-schema';
import type {
	HeyReachOperationInputs,
	HeyReachOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type HeyReachEndpointInputs = HeyReachOperationInputs;
export type HeyReachEndpointOutputs = HeyReachOperationOutputs;

export type {
	HeyReachJsonValue,
	HeyReachOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HeyReachEndpointInputSchemas =
	heyreachInputSchemas as unknown as Readonly<
		Record<keyof HeyReachEndpointInputs, z.ZodType>
	>;

export const HeyReachEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	heyreachOutputSchemas as unknown as Readonly<
		Record<keyof HeyReachEndpointOutputs, z.ZodType>
	>;
