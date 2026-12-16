import type { z } from 'zod';
import {
	teamviewerInputSchemas,
	teamviewerOutputSchemas,
} from './openapi-schema';
import type {
	TeamViewerOperationInputs,
	TeamViewerOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// The keys match the plugin API paths.

export type TeamViewerEndpointInputs = TeamViewerOperationInputs;
export type TeamViewerEndpointOutputs = TeamViewerOperationOutputs;

export type {
	TeamViewerJsonValue,
	TeamViewerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TeamViewerEndpointInputSchemas =
	teamviewerInputSchemas as unknown as Readonly<
		Record<keyof TeamViewerEndpointInputs, z.ZodType>
	>;

export const TeamViewerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	teamviewerOutputSchemas as unknown as Readonly<
		Record<keyof TeamViewerEndpointOutputs, z.ZodType>
	>;
