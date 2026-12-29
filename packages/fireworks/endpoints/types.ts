import type { z } from 'zod';
import {
	fireworksInputSchemas,
	fireworksOutputSchemas,
} from './openapi-schema';
import type {
	FireworksOperationInputs,
	FireworksOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type FireworksEndpointInputs = FireworksOperationInputs;
export type FireworksEndpointOutputs = FireworksOperationOutputs;

export type {
	FireworksJsonValue,
	FireworksOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FireworksEndpointInputSchemas =
	fireworksInputSchemas as unknown as Readonly<
		Record<keyof FireworksEndpointInputs, z.ZodType>
	>;

export const FireworksEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	fireworksOutputSchemas as unknown as Readonly<
		Record<keyof FireworksEndpointOutputs, z.ZodType>
	>;
