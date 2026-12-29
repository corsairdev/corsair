import type { z } from 'zod';
import { readaiInputSchemas, readaiOutputSchemas } from './openapi-schema';
import type {
	ReadaiOperationInputs,
	ReadaiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`meetings.get.create`, `invoices.list`).

export type ReadaiEndpointInputs = ReadaiOperationInputs;
export type ReadaiEndpointOutputs = ReadaiOperationOutputs;

export type {
	ReadaiJsonValue,
	ReadaiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ReadaiEndpointInputSchemas =
	readaiInputSchemas as unknown as Readonly<
		Record<keyof ReadaiEndpointInputs, z.ZodType>
	>;

export const ReadaiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	readaiOutputSchemas as unknown as Readonly<
		Record<keyof ReadaiEndpointOutputs, z.ZodType>
	>;
