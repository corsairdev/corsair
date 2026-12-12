import type { z } from 'zod';
import {
	autoboundInputSchemas,
	autoboundOutputSchemas,
} from './openapi-schema.js';
import type {
	AutoboundOperationInputs,
	AutoboundOperationOutputs,
} from './operation-types.js';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`alerts.delete.create`, `invoices.list`).

export type AutoboundEndpointInputs = AutoboundOperationInputs;
export type AutoboundEndpointOutputs = AutoboundOperationOutputs;

export type {
	AutoboundJsonValue,
	AutoboundOperationId,
} from './operation-types.js';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AutoboundEndpointInputSchemas =
	autoboundInputSchemas as unknown as Readonly<
		Record<keyof AutoboundEndpointInputs, z.ZodType>
	>;

export const AutoboundEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	autoboundOutputSchemas as unknown as Readonly<
		Record<keyof AutoboundEndpointOutputs, z.ZodType>
	>;
