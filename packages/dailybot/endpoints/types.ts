import type { z } from 'zod';
import { dailybotInputSchemas, dailybotOutputSchemas } from './openapi-schema';
import type {
	DailybotOperationInputs,
	DailybotOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`agentClaim.getLink`, `agentEmails.send`).

export type DailybotEndpointInputs = DailybotOperationInputs;
export type DailybotEndpointOutputs = DailybotOperationOutputs;

export type {
	DailybotJsonValue,
	DailybotOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DailybotEndpointInputSchemas =
	dailybotInputSchemas as unknown as Readonly<
		Record<keyof DailybotEndpointInputs, z.ZodType>
	>;

export const DailybotEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	dailybotOutputSchemas as unknown as Readonly<
		Record<keyof DailybotEndpointOutputs, z.ZodType>
	>;
