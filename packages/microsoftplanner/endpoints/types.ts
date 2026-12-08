import type { z } from 'zod';
import {
	microsoftplannerInputSchemas,
	microsoftplannerOutputSchemas,
} from './openapi-schema';
import type {
	MicrosoftPlannerOperationInputs,
	MicrosoftPlannerOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type MicrosoftPlannerEndpointInputs = MicrosoftPlannerOperationInputs;
export type MicrosoftPlannerEndpointOutputs = MicrosoftPlannerOperationOutputs;

export type {
	MicrosoftPlannerJsonValue,
	MicrosoftPlannerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MicrosoftPlannerEndpointInputSchemas =
	microsoftplannerInputSchemas as unknown as Readonly<
		Record<keyof MicrosoftPlannerEndpointInputs, z.ZodType>
	>;

export const MicrosoftPlannerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	microsoftplannerOutputSchemas as unknown as Readonly<
		Record<keyof MicrosoftPlannerEndpointOutputs, z.ZodType>
	>;
