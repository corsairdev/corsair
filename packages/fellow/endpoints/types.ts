import type { z } from 'zod';
import { fellowInputSchemas, fellowOutputSchemas } from './openapi-schema';
import type {
	FellowOperationInputs,
	FellowOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`actionItems.archive.create`, `invoices.list`).

export type FellowEndpointInputs = FellowOperationInputs;
export type FellowEndpointOutputs = FellowOperationOutputs;

export type {
	FellowJsonValue,
	FellowOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FellowEndpointInputSchemas =
	fellowInputSchemas as unknown as Readonly<
		Record<keyof FellowEndpointInputs, z.ZodType>
	>;

export const FellowEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	fellowOutputSchemas as unknown as Readonly<
		Record<keyof FellowEndpointOutputs, z.ZodType>
	>;
