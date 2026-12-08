import type { z } from 'zod';
import {
	triggerdevInputSchemas,
	triggerdevOutputSchemas,
} from './openapi-schema';
import type {
	TriggerDevOperationInputs,
	TriggerDevOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type TriggerDevEndpointInputs = TriggerDevOperationInputs;
export type TriggerDevEndpointOutputs = TriggerDevOperationOutputs;

export type {
	TriggerDevJsonValue,
	TriggerDevOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TriggerDevEndpointInputSchemas =
	triggerdevInputSchemas as unknown as Readonly<
		Record<keyof TriggerDevEndpointInputs, z.ZodType>
	>;

export const TriggerDevEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	triggerdevOutputSchemas as unknown as Readonly<
		Record<keyof TriggerDevEndpointOutputs, z.ZodType>
	>;
