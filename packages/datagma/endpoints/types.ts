import type { z } from 'zod';
import { datagmaInputSchemas, datagmaOutputSchemas } from './openapi-schema';
import type {
	DatagmaOperationInputs,
	DatagmaOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`companies.findSiren`, `companies.findSiren`).

export type DatagmaEndpointInputs = DatagmaOperationInputs;
export type DatagmaEndpointOutputs = DatagmaOperationOutputs;

export type {
	DatagmaJsonValue,
	DatagmaOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DatagmaEndpointInputSchemas =
	datagmaInputSchemas as unknown as Readonly<
		Record<keyof DatagmaEndpointInputs, z.ZodType>
	>;

export const DatagmaEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	datagmaOutputSchemas as unknown as Readonly<
		Record<keyof DatagmaEndpointOutputs, z.ZodType>
	>;
