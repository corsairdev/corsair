import type { z } from 'zod';
import { frameioInputSchemas, frameioOutputSchemas } from './openapi-schema';
import type {
	FrameioOperationInputs,
	FrameioOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type FrameioEndpointInputs = FrameioOperationInputs;
export type FrameioEndpointOutputs = FrameioOperationOutputs;

export type {
	FrameioJsonValue,
	FrameioOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FrameioEndpointInputSchemas =
	frameioInputSchemas as unknown as Readonly<
		Record<keyof FrameioEndpointInputs, z.ZodType>
	>;

export const FrameioEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	frameioOutputSchemas as unknown as Readonly<
		Record<keyof FrameioEndpointOutputs, z.ZodType>
	>;
