import type { z } from 'zod';
import { jobdivaInputSchemas, jobdivaOutputSchemas } from './openapi-schema';
import type {
	JobDivaOperationInputs,
	JobDivaOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`activities.createOrUpdateCandidateScreener.create`, `invoices.list`).

export type JobDivaEndpointInputs = JobDivaOperationInputs;
export type JobDivaEndpointOutputs = JobDivaOperationOutputs;

export type {
	JobDivaJsonValue,
	JobDivaOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const JobDivaEndpointInputSchemas =
	jobdivaInputSchemas as unknown as Readonly<
		Record<keyof JobDivaEndpointInputs, z.ZodType>
	>;

export const JobDivaEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	jobdivaOutputSchemas as unknown as Readonly<
		Record<keyof JobDivaEndpointOutputs, z.ZodType>
	>;
