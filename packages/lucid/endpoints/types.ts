import type { z } from 'zod';
import { lucidInputSchemas, lucidOutputSchemas } from './openapi-schema';
import type {
	LucidOperationInputs,
	LucidOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type LucidEndpointInputs = LucidOperationInputs;
export type LucidEndpointOutputs = LucidOperationOutputs;

export type {
	LucidJsonValue,
	LucidOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LucidEndpointInputSchemas =
	lucidInputSchemas as unknown as Readonly<
		Record<keyof LucidEndpointInputs, z.ZodType>
	>;

export const LucidEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	lucidOutputSchemas as unknown as Readonly<
		Record<keyof LucidEndpointOutputs, z.ZodType>
	>;
