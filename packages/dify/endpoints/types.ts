import type { z } from 'zod';
import { difyInputSchemas, difyOutputSchemas } from './openapi-schema';
import type {
	DifyOperationInputs,
	DifyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`annotations.delete.create`, `invoices.list`).

export type DifyEndpointInputs = DifyOperationInputs;
export type DifyEndpointOutputs = DifyOperationOutputs;

export type {
	DifyJsonValue,
	DifyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DifyEndpointInputSchemas = difyInputSchemas as unknown as Readonly<
	Record<keyof DifyEndpointInputs, z.ZodType>
>;

export const DifyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	difyOutputSchemas as unknown as Readonly<
		Record<keyof DifyEndpointOutputs, z.ZodType>
	>;
