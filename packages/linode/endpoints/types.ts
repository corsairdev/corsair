import type { z } from 'zod';
import { linodeInputSchemas, linodeOutputSchemas } from './openapi-schema';
import type {
	LinodeOperationInputs,
	LinodeOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// The keys match the plugin API paths.

export type LinodeEndpointInputs = LinodeOperationInputs;
export type LinodeEndpointOutputs = LinodeOperationOutputs;

export type {
	LinodeJsonValue,
	LinodeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LinodeEndpointInputSchemas =
	linodeInputSchemas as unknown as Readonly<
		Record<keyof LinodeEndpointInputs, z.ZodType>
	>;

export const LinodeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	linodeOutputSchemas as unknown as Readonly<
		Record<keyof LinodeEndpointOutputs, z.ZodType>
	>;
