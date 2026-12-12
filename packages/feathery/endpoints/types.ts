import type { z } from 'zod';
import { featheryInputSchemas, featheryOutputSchemas } from './openapi-schema';
import type {
	FeatheryOperationInputs,
	FeatheryOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`computerAgents.getRun.create`, `invoices.list`).

export type FeatheryEndpointInputs = FeatheryOperationInputs;
export type FeatheryEndpointOutputs = FeatheryOperationOutputs;

export type {
	FeatheryJsonValue,
	FeatheryOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FeatheryEndpointInputSchemas =
	featheryInputSchemas as unknown as Readonly<
		Record<keyof FeatheryEndpointInputs, z.ZodType>
	>;

export const FeatheryEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	featheryOutputSchemas as unknown as Readonly<
		Record<keyof FeatheryEndpointOutputs, z.ZodType>
	>;
