import type { z } from 'zod';
import {
	voiceflowInputSchemas,
	voiceflowOutputSchemas,
} from './openapi-schema';
import type {
	VoiceflowOperationInputs,
	VoiceflowOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`analytics.queryApiToolUsage.create`, `invoices.list`).

export type VoiceflowEndpointInputs = VoiceflowOperationInputs;
export type VoiceflowEndpointOutputs = VoiceflowOperationOutputs;

export type {
	VoiceflowJsonValue,
	VoiceflowOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const VoiceflowEndpointInputSchemas =
	voiceflowInputSchemas as unknown as Readonly<
		Record<keyof VoiceflowEndpointInputs, z.ZodType>
	>;

export const VoiceflowEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	voiceflowOutputSchemas as unknown as Readonly<
		Record<keyof VoiceflowEndpointOutputs, z.ZodType>
	>;
