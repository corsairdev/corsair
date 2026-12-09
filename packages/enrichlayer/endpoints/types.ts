import type { z } from 'zod';
import {
	enrichlayerInputSchemas,
	enrichlayerOutputSchemas,
} from './openapi-schema';
import type {
	EnrichLayerOperationInputs,
	EnrichLayerOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`companies.findByName`, `companies.findByName`).

export type EnrichLayerEndpointInputs = EnrichLayerOperationInputs;
export type EnrichLayerEndpointOutputs = EnrichLayerOperationOutputs;

export type {
	EnrichLayerJsonValue,
	EnrichLayerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EnrichLayerEndpointInputSchemas =
	enrichlayerInputSchemas as unknown as Readonly<
		Record<keyof EnrichLayerEndpointInputs, z.ZodType>
	>;

export const EnrichLayerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	enrichlayerOutputSchemas as unknown as Readonly<
		Record<keyof EnrichLayerEndpointOutputs, z.ZodType>
	>;
