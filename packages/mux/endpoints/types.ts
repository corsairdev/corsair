import type { z } from 'zod';
import { muxInputSchemas, muxOutputSchemas } from './openapi-schema';
import type {
	MuxOperationInputs,
	MuxOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type MuxEndpointInputs = MuxOperationInputs;
export type MuxEndpointOutputs = MuxOperationOutputs;

export type {
	MuxJsonValue,
	MuxOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MuxEndpointInputSchemas = muxInputSchemas as unknown as Readonly<
	Record<keyof MuxEndpointInputs, z.ZodType>
>;

export const MuxEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	muxOutputSchemas as unknown as Readonly<
		Record<keyof MuxEndpointOutputs, z.ZodType>
	>;
