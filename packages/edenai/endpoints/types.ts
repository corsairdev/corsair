import type { z } from 'zod';
import { edenaiInputSchemas, edenaiOutputSchemas } from './openapi-schema';
import type {
	EdenAIOperationInputs,
	EdenAIOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`apiKeys.get.create`, `invoices.list`).

export type EdenAIEndpointInputs = EdenAIOperationInputs;
export type EdenAIEndpointOutputs = EdenAIOperationOutputs;

export type {
	EdenAIJsonValue,
	EdenAIOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EdenAIEndpointInputSchemas =
	edenaiInputSchemas as unknown as Readonly<
		Record<keyof EdenAIEndpointInputs, z.ZodType>
	>;

export const EdenAIEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	edenaiOutputSchemas as unknown as Readonly<
		Record<keyof EdenAIEndpointOutputs, z.ZodType>
	>;
