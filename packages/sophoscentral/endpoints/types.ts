import type { z } from 'zod';
import {
	sophoscentralInputSchemas,
	sophoscentralOutputSchemas,
} from './openapi-schema';
import type {
	SophosCentralOperationInputs,
	SophosCentralOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// The keys match the plugin API paths.

export type SophosCentralEndpointInputs = SophosCentralOperationInputs;
export type SophosCentralEndpointOutputs = SophosCentralOperationOutputs;

export type {
	SophosCentralJsonValue,
	SophosCentralOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SophosCentralEndpointInputSchemas =
	sophoscentralInputSchemas as unknown as Readonly<
		Record<keyof SophosCentralEndpointInputs, z.ZodType>
	>;

export const SophosCentralEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sophoscentralOutputSchemas as unknown as Readonly<
		Record<keyof SophosCentralEndpointOutputs, z.ZodType>
	>;
