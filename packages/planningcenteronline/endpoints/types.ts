import type { z } from 'zod';
import {
	planningcenteronlineInputSchemas,
	planningcenteronlineOutputSchemas,
} from './openapi-schema';
import type {
	PlanningCenterOnlineOperationInputs,
	PlanningCenterOnlineOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`api.organization.get.create`, `invoices.list`).

export type PlanningCenterOnlineEndpointInputs =
	PlanningCenterOnlineOperationInputs;
export type PlanningCenterOnlineEndpointOutputs =
	PlanningCenterOnlineOperationOutputs;

export type {
	PlanningCenterOnlineJsonValue,
	PlanningCenterOnlineOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PlanningCenterOnlineEndpointInputSchemas =
	planningcenteronlineInputSchemas as unknown as Readonly<
		Record<keyof PlanningCenterOnlineEndpointInputs, z.ZodType>
	>;

export const PlanningCenterOnlineEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	planningcenteronlineOutputSchemas as unknown as Readonly<
		Record<keyof PlanningCenterOnlineEndpointOutputs, z.ZodType>
	>;
