import type { z } from 'zod';
import { deepgramInputSchemas, deepgramOutputSchemas } from './openapi-schema';
import type {
	DeepgramOperationInputs,
	DeepgramOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type DeepgramEndpointInputs = DeepgramOperationInputs;
export type DeepgramEndpointOutputs = DeepgramOperationOutputs;

export type {
	DeepgramJsonValue,
	DeepgramOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DeepgramEndpointInputSchemas =
	deepgramInputSchemas as unknown as Readonly<
		Record<keyof DeepgramEndpointInputs, z.ZodType>
	>;

export const DeepgramEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	deepgramOutputSchemas as unknown as Readonly<
		Record<keyof DeepgramEndpointOutputs, z.ZodType>
	>;
