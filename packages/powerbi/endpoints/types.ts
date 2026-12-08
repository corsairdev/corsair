import type { z } from 'zod';
import { powerbiInputSchemas, powerbiOutputSchemas } from './openapi-schema';
import type {
	PowerBiOperationInputs,
	PowerBiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type PowerBiEndpointInputs = PowerBiOperationInputs;
export type PowerBiEndpointOutputs = PowerBiOperationOutputs;

export type {
	PowerBiJsonValue,
	PowerBiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PowerBiEndpointInputSchemas =
	powerbiInputSchemas as unknown as Readonly<
		Record<keyof PowerBiEndpointInputs, z.ZodType>
	>;

export const PowerBiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	powerbiOutputSchemas as unknown as Readonly<
		Record<keyof PowerBiEndpointOutputs, z.ZodType>
	>;
