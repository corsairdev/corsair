import type { z } from 'zod';
import {
	workdayadaptiveplanningInputSchemas,
	workdayadaptiveplanningOutputSchemas,
} from './openapi-schema';
import type {
	WorkdayAdaptivePlanningOperationInputs,
	WorkdayAdaptivePlanningOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.create.create`, `invoices.list`).

export type WorkdayAdaptivePlanningEndpointInputs =
	WorkdayAdaptivePlanningOperationInputs;
export type WorkdayAdaptivePlanningEndpointOutputs =
	WorkdayAdaptivePlanningOperationOutputs;

export type {
	WorkdayAdaptivePlanningJsonValue,
	WorkdayAdaptivePlanningOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const WorkdayAdaptivePlanningEndpointInputSchemas =
	workdayadaptiveplanningInputSchemas as unknown as Readonly<
		Record<keyof WorkdayAdaptivePlanningEndpointInputs, z.ZodType>
	>;

export const WorkdayAdaptivePlanningEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	workdayadaptiveplanningOutputSchemas as unknown as Readonly<
		Record<keyof WorkdayAdaptivePlanningEndpointOutputs, z.ZodType>
	>;
