import type { z } from 'zod';
import {
	vivaengageInputSchemas,
	vivaengageOutputSchemas,
} from './openapi-schema';
import type {
	VivaEngageOperationInputs,
	VivaEngageOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type VivaEngageEndpointInputs = VivaEngageOperationInputs;
export type VivaEngageEndpointOutputs = VivaEngageOperationOutputs;

export type {
	VivaEngageJsonValue,
	VivaEngageOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const VivaEngageEndpointInputSchemas =
	vivaengageInputSchemas as unknown as Readonly<
		Record<keyof VivaEngageEndpointInputs, z.ZodType>
	>;

export const VivaEngageEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	vivaengageOutputSchemas as unknown as Readonly<
		Record<keyof VivaEngageEndpointOutputs, z.ZodType>
	>;
