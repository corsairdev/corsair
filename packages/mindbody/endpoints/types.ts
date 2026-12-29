import type { z } from 'zod';
import { mindbodyInputSchemas, mindbodyOutputSchemas } from './openapi-schema';
import type {
	MindbodyOperationInputs,
	MindbodyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`appointments.add`, `appointments.addAddOn`).

export type MindbodyEndpointInputs = MindbodyOperationInputs;
export type MindbodyEndpointOutputs = MindbodyOperationOutputs;

export type {
	MindbodyJsonValue,
	MindbodyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MindbodyEndpointInputSchemas =
	mindbodyInputSchemas as unknown as Readonly<
		Record<keyof MindbodyEndpointInputs, z.ZodType>
	>;

export const MindbodyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	mindbodyOutputSchemas as unknown as Readonly<
		Record<keyof MindbodyEndpointOutputs, z.ZodType>
	>;
