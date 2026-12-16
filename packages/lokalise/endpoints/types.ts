import type { z } from 'zod';
import { lokaliseInputSchemas, lokaliseOutputSchemas } from './openapi-schema';
import type {
	LokaliseOperationInputs,
	LokaliseOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type LokaliseEndpointInputs = LokaliseOperationInputs;
export type LokaliseEndpointOutputs = LokaliseOperationOutputs;

export type {
	LokaliseJsonValue,
	LokaliseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LokaliseEndpointInputSchemas =
	lokaliseInputSchemas as unknown as Readonly<
		Record<keyof LokaliseEndpointInputs, z.ZodType>
	>;

export const LokaliseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	lokaliseOutputSchemas as unknown as Readonly<
		Record<keyof LokaliseEndpointOutputs, z.ZodType>
	>;
