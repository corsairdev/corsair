import type { z } from 'zod';
import { sellsyInputSchemas, sellsyOutputSchemas } from './openapi-schema';
import type {
	SellsyOperationInputs,
	SellsyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accountingCodes.delete.create`, `invoices.list`).

export type SellsyEndpointInputs = SellsyOperationInputs;
export type SellsyEndpointOutputs = SellsyOperationOutputs;

export type {
	SellsyJsonValue,
	SellsyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SellsyEndpointInputSchemas =
	sellsyInputSchemas as unknown as Readonly<
		Record<keyof SellsyEndpointInputs, z.ZodType>
	>;

export const SellsyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sellsyOutputSchemas as unknown as Readonly<
		Record<keyof SellsyEndpointOutputs, z.ZodType>
	>;
