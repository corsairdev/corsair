import type { z } from 'zod';
import { filtratInputSchemas, filtratOutputSchemas } from './openapi-schema';
import type {
	FiltratOperationInputs,
	FiltratOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`activityWatchers.cancel.create`, `invoices.list`).

export type FiltratEndpointInputs = FiltratOperationInputs;
export type FiltratEndpointOutputs = FiltratOperationOutputs;

export type {
	FiltratJsonValue,
	FiltratOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FiltratEndpointInputSchemas =
	filtratInputSchemas as unknown as Readonly<
		Record<keyof FiltratEndpointInputs, z.ZodType>
	>;

export const FiltratEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	filtratOutputSchemas as unknown as Readonly<
		Record<keyof FiltratEndpointOutputs, z.ZodType>
	>;
