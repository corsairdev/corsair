import type { z } from 'zod';
import {
	commercelayerInputSchemas,
	commercelayerOutputSchemas,
} from './openapi-schema';
import type {
	CommercelayerOperationInputs,
	CommercelayerOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`addresses.create`, `addresses.delete`).

export type CommercelayerEndpointInputs = CommercelayerOperationInputs;
export type CommercelayerEndpointOutputs = CommercelayerOperationOutputs;

export type {
	CommercelayerJsonValue,
	CommercelayerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CommercelayerEndpointInputSchemas =
	commercelayerInputSchemas as unknown as Readonly<
		Record<keyof CommercelayerEndpointInputs, z.ZodType>
	>;

export const CommercelayerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	commercelayerOutputSchemas as unknown as Readonly<
		Record<keyof CommercelayerEndpointOutputs, z.ZodType>
	>;
