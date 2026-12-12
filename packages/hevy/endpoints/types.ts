import type { z } from 'zod';
import { hevyInputSchemas, hevyOutputSchemas } from './openapi-schema';
import type {
	HevyOperationInputs,
	HevyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`bodyMeasurements.get.create`, `invoices.list`).

export type HevyEndpointInputs = HevyOperationInputs;
export type HevyEndpointOutputs = HevyOperationOutputs;

export type {
	HevyJsonValue,
	HevyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HevyEndpointInputSchemas = hevyInputSchemas as unknown as Readonly<
	Record<keyof HevyEndpointInputs, z.ZodType>
>;

export const HevyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	hevyOutputSchemas as unknown as Readonly<
		Record<keyof HevyEndpointOutputs, z.ZodType>
	>;
