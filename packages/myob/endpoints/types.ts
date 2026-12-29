import type { z } from 'zod';
import { myobInputSchemas, myobOutputSchemas } from './openapi-schema';
import type {
	MyobOperationInputs,
	MyobOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.create.create`, `invoices.list`).

export type MyobEndpointInputs = MyobOperationInputs;
export type MyobEndpointOutputs = MyobOperationOutputs;

export type {
	MyobJsonValue,
	MyobOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MyobEndpointInputSchemas = myobInputSchemas as unknown as Readonly<
	Record<keyof MyobEndpointInputs, z.ZodType>
>;

export const MyobEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	myobOutputSchemas as unknown as Readonly<
		Record<keyof MyobEndpointOutputs, z.ZodType>
	>;
