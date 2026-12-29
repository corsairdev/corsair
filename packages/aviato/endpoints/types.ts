import type { z } from 'zod';
import { aviatoInputSchemas, aviatoOutputSchemas } from './openapi-schema';
import type {
	AviatoOperationInputs,
	AviatoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`billing.getBalance`, `billing.getBalance`).

export type AviatoEndpointInputs = AviatoOperationInputs;
export type AviatoEndpointOutputs = AviatoOperationOutputs;

export type {
	AviatoJsonValue,
	AviatoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AviatoEndpointInputSchemas =
	aviatoInputSchemas as unknown as Readonly<
		Record<keyof AviatoEndpointInputs, z.ZodType>
	>;

export const AviatoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	aviatoOutputSchemas as unknown as Readonly<
		Record<keyof AviatoEndpointOutputs, z.ZodType>
	>;
