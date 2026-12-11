import type { z } from 'zod';
import { pleoInputSchemas, pleoOutputSchemas } from './openapi-schema';
import type {
	PleoOperationInputs,
	PleoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accountingEntries.get.create`, `invoices.list`).

export type PleoEndpointInputs = PleoOperationInputs;
export type PleoEndpointOutputs = PleoOperationOutputs;

export type {
	PleoJsonValue,
	PleoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PleoEndpointInputSchemas = pleoInputSchemas as unknown as Readonly<
	Record<keyof PleoEndpointInputs, z.ZodType>
>;

export const PleoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pleoOutputSchemas as unknown as Readonly<
		Record<keyof PleoEndpointOutputs, z.ZodType>
	>;
