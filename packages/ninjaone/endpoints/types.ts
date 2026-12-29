import type { z } from 'zod';
import { ninjaoneInputSchemas, ninjaoneOutputSchemas } from './openapi-schema';
import type {
	NinjaOneOperationInputs,
	NinjaOneOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// The keys match the plugin API paths.

export type NinjaOneEndpointInputs = NinjaOneOperationInputs;
export type NinjaOneEndpointOutputs = NinjaOneOperationOutputs;

export type {
	NinjaOneJsonValue,
	NinjaOneOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const NinjaOneEndpointInputSchemas =
	ninjaoneInputSchemas as unknown as Readonly<
		Record<keyof NinjaOneEndpointInputs, z.ZodType>
	>;

export const NinjaOneEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	ninjaoneOutputSchemas as unknown as Readonly<
		Record<keyof NinjaOneEndpointOutputs, z.ZodType>
	>;
