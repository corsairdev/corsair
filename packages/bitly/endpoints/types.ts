import type { z } from 'zod';
import { bitlyInputSchemas, bitlyOutputSchemas } from './openapi-schema';
import type {
	BitlyOperationInputs,
	BitlyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`bitlinks.create`, `bitlinks.list`).

export type BitlyEndpointInputs = BitlyOperationInputs;
export type BitlyEndpointOutputs = BitlyOperationOutputs;

export type {
	BitlyJsonValue,
	BitlyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BitlyEndpointInputSchemas =
	bitlyInputSchemas as unknown as Readonly<
		Record<keyof BitlyEndpointInputs, z.ZodType>
	>;

export const BitlyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	bitlyOutputSchemas as unknown as Readonly<
		Record<keyof BitlyEndpointOutputs, z.ZodType>
	>;
