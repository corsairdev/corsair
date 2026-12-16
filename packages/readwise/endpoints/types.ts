import type { z } from 'zod';
import { readwiseInputSchemas, readwiseOutputSchemas } from './openapi-schema';
import type {
	ReadwiseOperationInputs,
	ReadwiseOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`auth.check.create`, `invoices.list`).

export type ReadwiseEndpointInputs = ReadwiseOperationInputs;
export type ReadwiseEndpointOutputs = ReadwiseOperationOutputs;

export type {
	ReadwiseJsonValue,
	ReadwiseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ReadwiseEndpointInputSchemas =
	readwiseInputSchemas as unknown as Readonly<
		Record<keyof ReadwiseEndpointInputs, z.ZodType>
	>;

export const ReadwiseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	readwiseOutputSchemas as unknown as Readonly<
		Record<keyof ReadwiseEndpointOutputs, z.ZodType>
	>;
