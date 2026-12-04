import type { z } from 'zod';
import type {
	LegacyKalshiEndpointInputs,
	LegacyKalshiEndpointOutputs,
} from './legacy-types';
import { kalshiInputSchemas, kalshiOutputSchemas } from './openapi-schema';
import type {
	KalshiOperationInputs,
	KalshiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`pulls.reviews.create`, `issues.list`).

// The camelCase keys 0.1.x used (`ordersCreate`) are kept next to the
// operation ids, so `KalshiEndpointInputs['ordersCreate']` still compiles.
export type KalshiEndpointInputs = KalshiOperationInputs &
	LegacyKalshiEndpointInputs;
export type KalshiEndpointOutputs = KalshiOperationOutputs &
	LegacyKalshiEndpointOutputs;

export type {
	KalshiJsonValue,
	KalshiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const KalshiEndpointInputSchemas =
	kalshiInputSchemas as unknown as Readonly<
		Record<keyof KalshiOperationInputs, z.ZodType>
	>;

export const KalshiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	kalshiOutputSchemas as unknown as Readonly<
		Record<keyof KalshiOperationOutputs, z.ZodType>
	>;
