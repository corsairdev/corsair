import type { z } from 'zod';
import { devcycleInputSchemas, devcycleOutputSchemas } from './openapi-schema';
import type {
	DevCycleOperationInputs,
	DevCycleOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`variables.create`, `variables.list`).

export type DevCycleEndpointInputs = DevCycleOperationInputs;
export type DevCycleEndpointOutputs = DevCycleOperationOutputs;

export type {
	DevCycleJsonValue,
	DevCycleOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DevCycleEndpointInputSchemas =
	devcycleInputSchemas as unknown as Readonly<
		Record<keyof DevCycleEndpointInputs, z.ZodType>
	>;

export const DevCycleEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	devcycleOutputSchemas as unknown as Readonly<
		Record<keyof DevCycleEndpointOutputs, z.ZodType>
	>;
