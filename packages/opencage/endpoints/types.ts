import type { z } from 'zod';
import { opencageInputSchemas, opencageOutputSchemas } from './openapi-schema';
import type {
	OpenCageOperationInputs,
	OpenCageOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type OpenCageEndpointInputs = OpenCageOperationInputs;
export type OpenCageEndpointOutputs = OpenCageOperationOutputs;

export type {
	OpenCageJsonValue,
	OpenCageOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const OpenCageEndpointInputSchemas =
	opencageInputSchemas as unknown as Readonly<
		Record<keyof OpenCageEndpointInputs, z.ZodType>
	>;

export const OpenCageEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	opencageOutputSchemas as unknown as Readonly<
		Record<keyof OpenCageEndpointOutputs, z.ZodType>
	>;
