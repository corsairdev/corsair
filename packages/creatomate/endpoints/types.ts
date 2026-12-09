import type { z } from 'zod';
import {
	creatomateInputSchemas,
	creatomateOutputSchemas,
} from './openapi-schema';
import type {
	CreatomateOperationInputs,
	CreatomateOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`feeds.get.create`, `invoices.list`).

export type CreatomateEndpointInputs = CreatomateOperationInputs;
export type CreatomateEndpointOutputs = CreatomateOperationOutputs;

export type {
	CreatomateJsonValue,
	CreatomateOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CreatomateEndpointInputSchemas =
	creatomateInputSchemas as unknown as Readonly<
		Record<keyof CreatomateEndpointInputs, z.ZodType>
	>;

export const CreatomateEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	creatomateOutputSchemas as unknown as Readonly<
		Record<keyof CreatomateEndpointOutputs, z.ZodType>
	>;
