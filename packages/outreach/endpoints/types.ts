import type { z } from 'zod';
import { outreachInputSchemas, outreachOutputSchemas } from './openapi-schema';
import type {
	OutreachOperationInputs,
	OutreachOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accountNotes.create`, `accountNotes.delete`).

export type OutreachEndpointInputs = OutreachOperationInputs;
export type OutreachEndpointOutputs = OutreachOperationOutputs;

export type {
	OutreachJsonValue,
	OutreachOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const OutreachEndpointInputSchemas =
	outreachInputSchemas as unknown as Readonly<
		Record<keyof OutreachEndpointInputs, z.ZodType>
	>;

export const OutreachEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	outreachOutputSchemas as unknown as Readonly<
		Record<keyof OutreachEndpointOutputs, z.ZodType>
	>;
