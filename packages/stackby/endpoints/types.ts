import type { z } from 'zod';
import { stackbyInputSchemas, stackbyOutputSchemas } from './openapi-schema';
import type {
	StackbyOperationInputs,
	StackbyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`fields.create.create`, `invoices.list`).

export type StackbyEndpointInputs = StackbyOperationInputs;
export type StackbyEndpointOutputs = StackbyOperationOutputs;

export type {
	StackbyJsonValue,
	StackbyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const StackbyEndpointInputSchemas =
	stackbyInputSchemas as unknown as Readonly<
		Record<keyof StackbyEndpointInputs, z.ZodType>
	>;

export const StackbyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	stackbyOutputSchemas as unknown as Readonly<
		Record<keyof StackbyEndpointOutputs, z.ZodType>
	>;
