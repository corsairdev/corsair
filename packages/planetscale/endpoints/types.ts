import type { z } from 'zod';
import {
	planetscaleInputSchemas,
	planetscaleOutputSchemas,
} from './openapi-schema';
import type {
	PlanetScaleOperationInputs,
	PlanetScaleOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type PlanetScaleEndpointInputs = PlanetScaleOperationInputs;
export type PlanetScaleEndpointOutputs = PlanetScaleOperationOutputs;

export type {
	PlanetScaleJsonValue,
	PlanetScaleOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PlanetScaleEndpointInputSchemas =
	planetscaleInputSchemas as unknown as Readonly<
		Record<keyof PlanetScaleEndpointInputs, z.ZodType>
	>;

export const PlanetScaleEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	planetscaleOutputSchemas as unknown as Readonly<
		Record<keyof PlanetScaleEndpointOutputs, z.ZodType>
	>;
