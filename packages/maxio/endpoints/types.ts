import type { z } from 'zod';
import { maxioInputSchemas, maxioOutputSchemas } from './openapi-schema';
import type {
	MaxioOperationInputs,
	MaxioOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`components.archive.create`, `invoices.list`).

export type MaxioEndpointInputs = MaxioOperationInputs;
export type MaxioEndpointOutputs = MaxioOperationOutputs;

export type {
	MaxioJsonValue,
	MaxioOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MaxioEndpointInputSchemas =
	maxioInputSchemas as unknown as Readonly<
		Record<keyof MaxioEndpointInputs, z.ZodType>
	>;

export const MaxioEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	maxioOutputSchemas as unknown as Readonly<
		Record<keyof MaxioEndpointOutputs, z.ZodType>
	>;
