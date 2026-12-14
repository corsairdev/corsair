import type { z } from 'zod';
import { jobadderInputSchemas, jobadderOutputSchemas } from './openapi-schema';
import type {
	JobAdderOperationInputs,
	JobAdderOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`applications.activities.create.create`, `invoices.list`).

export type JobAdderEndpointInputs = JobAdderOperationInputs;
export type JobAdderEndpointOutputs = JobAdderOperationOutputs;

export type {
	JobAdderJsonValue,
	JobAdderOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const JobAdderEndpointInputSchemas =
	jobadderInputSchemas as unknown as Readonly<
		Record<keyof JobAdderEndpointInputs, z.ZodType>
	>;

export const JobAdderEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	jobadderOutputSchemas as unknown as Readonly<
		Record<keyof JobAdderEndpointOutputs, z.ZodType>
	>;
