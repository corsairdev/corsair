import type { z } from 'zod';
import { blandaiInputSchemas, blandaiOutputSchemas } from './openapi-schema';
import type {
	BlandaiOperationInputs,
	BlandaiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`agentBranches.create.create`, `invoices.list`).

export type BlandaiEndpointInputs = BlandaiOperationInputs;
export type BlandaiEndpointOutputs = BlandaiOperationOutputs;

export type {
	BlandaiJsonValue,
	BlandaiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BlandaiEndpointInputSchemas =
	blandaiInputSchemas as unknown as Readonly<
		Record<keyof BlandaiEndpointInputs, z.ZodType>
	>;

export const BlandaiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	blandaiOutputSchemas as unknown as Readonly<
		Record<keyof BlandaiEndpointOutputs, z.ZodType>
	>;
