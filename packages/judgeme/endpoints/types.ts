import type { z } from 'zod';
import { judgemeInputSchemas, judgemeOutputSchemas } from './openapi-schema';
import type {
	JudgeMeOperationInputs,
	JudgeMeOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type JudgeMeEndpointInputs = JudgeMeOperationInputs;
export type JudgeMeEndpointOutputs = JudgeMeOperationOutputs;

export type {
	JudgeMeJsonValue,
	JudgeMeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const JudgeMeEndpointInputSchemas =
	judgemeInputSchemas as unknown as Readonly<
		Record<keyof JudgeMeEndpointInputs, z.ZodType>
	>;

export const JudgeMeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	judgemeOutputSchemas as unknown as Readonly<
		Record<keyof JudgeMeEndpointOutputs, z.ZodType>
	>;
