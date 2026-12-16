import type { z } from 'zod';
import { frontInputSchemas, frontOutputSchemas } from './openapi-schema';
import type {
	FrontOperationInputs,
	FrontOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type FrontEndpointInputs = FrontOperationInputs;
export type FrontEndpointOutputs = FrontOperationOutputs;

export type {
	FrontJsonValue,
	FrontOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FrontEndpointInputSchemas =
	frontInputSchemas as unknown as Readonly<
		Record<keyof FrontEndpointInputs, z.ZodType>
	>;

export const FrontEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	frontOutputSchemas as unknown as Readonly<
		Record<keyof FrontEndpointOutputs, z.ZodType>
	>;
