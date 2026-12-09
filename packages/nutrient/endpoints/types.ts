import type { z } from 'zod';
import { nutrientInputSchemas, nutrientOutputSchemas } from './openapi-schema';
import type {
	NutrientOperationInputs,
	NutrientOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getRequestUsage.create`, `invoices.list`).

export type NutrientEndpointInputs = NutrientOperationInputs;
export type NutrientEndpointOutputs = NutrientOperationOutputs;

export type {
	NutrientJsonValue,
	NutrientOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const NutrientEndpointInputSchemas =
	nutrientInputSchemas as unknown as Readonly<
		Record<keyof NutrientEndpointInputs, z.ZodType>
	>;

export const NutrientEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	nutrientOutputSchemas as unknown as Readonly<
		Record<keyof NutrientEndpointOutputs, z.ZodType>
	>;
