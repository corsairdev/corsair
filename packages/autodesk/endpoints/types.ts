import type { z } from 'zod';
import { autodeskInputSchemas, autodeskOutputSchemas } from './openapi-schema';
import type {
	AutodeskOperationInputs,
	AutodeskOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// The keys match the plugin API paths.

export type AutodeskEndpointInputs = AutodeskOperationInputs;
export type AutodeskEndpointOutputs = AutodeskOperationOutputs;

export type {
	AutodeskJsonValue,
	AutodeskOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AutodeskEndpointInputSchemas =
	autodeskInputSchemas as unknown as Readonly<
		Record<keyof AutodeskEndpointInputs, z.ZodType>
	>;

export const AutodeskEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	autodeskOutputSchemas as unknown as Readonly<
		Record<keyof AutodeskEndpointOutputs, z.ZodType>
	>;
