import type { z } from 'zod';
import { vlmrunInputSchemas, vlmrunOutputSchemas } from './openapi-schema';
import type {
	VlmRunOperationInputs,
	VlmRunOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`agentExecutions.get.create`, `invoices.list`).

export type VlmRunEndpointInputs = VlmRunOperationInputs;
export type VlmRunEndpointOutputs = VlmRunOperationOutputs;

export type {
	VlmRunJsonValue,
	VlmRunOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const VlmRunEndpointInputSchemas =
	vlmrunInputSchemas as unknown as Readonly<
		Record<keyof VlmRunEndpointInputs, z.ZodType>
	>;

export const VlmRunEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	vlmrunOutputSchemas as unknown as Readonly<
		Record<keyof VlmRunEndpointOutputs, z.ZodType>
	>;
