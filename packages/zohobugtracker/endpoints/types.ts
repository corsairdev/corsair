import type { z } from 'zod';
import {
	zohobugtrackerInputSchemas,
	zohobugtrackerOutputSchemas,
} from './openapi-schema';
import type {
	ZohoBugTrackerOperationInputs,
	ZohoBugTrackerOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoBugTrackerEndpointInputs = ZohoBugTrackerOperationInputs;
export type ZohoBugTrackerEndpointOutputs = ZohoBugTrackerOperationOutputs;

export type {
	ZohoBugTrackerJsonValue,
	ZohoBugTrackerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoBugTrackerEndpointInputSchemas =
	zohobugtrackerInputSchemas as unknown as Readonly<
		Record<keyof ZohoBugTrackerEndpointInputs, z.ZodType>
	>;

export const ZohoBugTrackerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohobugtrackerOutputSchemas as unknown as Readonly<
		Record<keyof ZohoBugTrackerEndpointOutputs, z.ZodType>
	>;
