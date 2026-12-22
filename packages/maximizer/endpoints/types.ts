import type { z } from 'zod';
import {
	maximizerInputSchemas,
	maximizerOutputSchemas,
} from './openapi-schema';
import type {
	MaximizerOperationInputs,
	MaximizerOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`webhookSubscriptions.addRecipient.create`, `invoices.list`).

export type MaximizerEndpointInputs = MaximizerOperationInputs;
export type MaximizerEndpointOutputs = MaximizerOperationOutputs;

export type {
	MaximizerJsonValue,
	MaximizerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MaximizerEndpointInputSchemas =
	maximizerInputSchemas as unknown as Readonly<
		Record<keyof MaximizerEndpointInputs, z.ZodType>
	>;

export const MaximizerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	maximizerOutputSchemas as unknown as Readonly<
		Record<keyof MaximizerEndpointOutputs, z.ZodType>
	>;
