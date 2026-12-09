import type { z } from 'zod';
import {
	promptlayerInputSchemas,
	promptlayerOutputSchemas,
} from './openapi-schema';
import type {
	PromptLayerOperationInputs,
	PromptLayerOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`folderExternalIds.attach.create`, `invoices.list`).

export type PromptLayerEndpointInputs = PromptLayerOperationInputs;
export type PromptLayerEndpointOutputs = PromptLayerOperationOutputs;

export type {
	PromptLayerJsonValue,
	PromptLayerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PromptLayerEndpointInputSchemas =
	promptlayerInputSchemas as unknown as Readonly<
		Record<keyof PromptLayerEndpointInputs, z.ZodType>
	>;

export const PromptLayerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	promptlayerOutputSchemas as unknown as Readonly<
		Record<keyof PromptLayerEndpointOutputs, z.ZodType>
	>;
