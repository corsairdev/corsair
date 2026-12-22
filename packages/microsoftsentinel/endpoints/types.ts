import type { z } from 'zod';
import {
	microsoftsentinelInputSchemas,
	microsoftsentinelOutputSchemas,
} from './openapi-schema';
import type {
	MicrosoftSentinelOperationInputs,
	MicrosoftSentinelOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`group.action`).

export type MicrosoftSentinelEndpointInputs = MicrosoftSentinelOperationInputs;
export type MicrosoftSentinelEndpointOutputs =
	MicrosoftSentinelOperationOutputs;

export type {
	MicrosoftSentinelJsonValue,
	MicrosoftSentinelOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MicrosoftSentinelEndpointInputSchemas =
	microsoftsentinelInputSchemas as unknown as Readonly<
		Record<keyof MicrosoftSentinelEndpointInputs, z.ZodType>
	>;

export const MicrosoftSentinelEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	microsoftsentinelOutputSchemas as unknown as Readonly<
		Record<keyof MicrosoftSentinelEndpointOutputs, z.ZodType>
	>;
