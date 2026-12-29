import type { z } from 'zod';
import { jobberInputSchemas, jobberOutputSchemas } from './openapi-schema';
import type {
	JobberOperationInputs,
	JobberOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type JobberEndpointInputs = JobberOperationInputs;
export type JobberEndpointOutputs = JobberOperationOutputs;

export type {
	JobberJsonValue,
	JobberOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const JobberEndpointInputSchemas =
	jobberInputSchemas as unknown as Readonly<
		Record<keyof JobberEndpointInputs, z.ZodType>
	>;

export const JobberEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	jobberOutputSchemas as unknown as Readonly<
		Record<keyof JobberEndpointOutputs, z.ZodType>
	>;
