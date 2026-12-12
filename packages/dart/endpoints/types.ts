import type { z } from 'zod';
import { dartInputSchemas, dartOutputSchemas } from './openapi-schema';
import type {
	DartOperationInputs,
	DartOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`agents.delete.create`, `invoices.list`).

export type DartEndpointInputs = DartOperationInputs;
export type DartEndpointOutputs = DartOperationOutputs;

export type {
	DartJsonValue,
	DartOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DartEndpointInputSchemas = dartInputSchemas as unknown as Readonly<
	Record<keyof DartEndpointInputs, z.ZodType>
>;

export const DartEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	dartOutputSchemas as unknown as Readonly<
		Record<keyof DartEndpointOutputs, z.ZodType>
	>;
