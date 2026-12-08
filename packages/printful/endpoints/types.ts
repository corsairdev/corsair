import type { z } from 'zod';
import { printfulInputSchemas, printfulOutputSchemas } from './openapi-schema';
import type {
	PrintfulOperationInputs,
	PrintfulOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type PrintfulEndpointInputs = PrintfulOperationInputs;
export type PrintfulEndpointOutputs = PrintfulOperationOutputs;

export type {
	PrintfulJsonValue,
	PrintfulOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PrintfulEndpointInputSchemas =
	printfulInputSchemas as unknown as Readonly<
		Record<keyof PrintfulEndpointInputs, z.ZodType>
	>;

export const PrintfulEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	printfulOutputSchemas as unknown as Readonly<
		Record<keyof PrintfulEndpointOutputs, z.ZodType>
	>;
