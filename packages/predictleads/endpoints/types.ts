import type { z } from 'zod';
import {
	predictleadsInputSchemas,
	predictleadsOutputSchemas,
} from './openapi-schema';
import type {
	PredictleadsOperationInputs,
	PredictleadsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type PredictleadsEndpointInputs = PredictleadsOperationInputs;
export type PredictleadsEndpointOutputs = PredictleadsOperationOutputs;

export type {
	PredictleadsJsonValue,
	PredictleadsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PredictleadsEndpointInputSchemas =
	predictleadsInputSchemas as unknown as Readonly<
		Record<keyof PredictleadsEndpointInputs, z.ZodType>
	>;

export const PredictleadsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	predictleadsOutputSchemas as unknown as Readonly<
		Record<keyof PredictleadsEndpointOutputs, z.ZodType>
	>;
