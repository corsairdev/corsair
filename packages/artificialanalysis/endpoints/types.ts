import type { z } from 'zod';
import {
	artificialanalysisInputSchemas,
	artificialanalysisOutputSchemas,
} from './openapi-schema';
import type {
	ArtificialanalysisOperationInputs,
	ArtificialanalysisOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Artificialanalysis operation name.

export type ArtificialanalysisEndpointInputs =
	ArtificialanalysisOperationInputs;
export type ArtificialanalysisEndpointOutputs =
	ArtificialanalysisOperationOutputs;

export type {
	ArtificialanalysisJsonValue,
	ArtificialanalysisOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ArtificialanalysisEndpointInputSchemas =
	artificialanalysisInputSchemas as unknown as Readonly<
		Record<keyof ArtificialanalysisEndpointInputs, z.ZodType>
	>;

export const ArtificialanalysisEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	artificialanalysisOutputSchemas as unknown as Readonly<
		Record<keyof ArtificialanalysisEndpointOutputs, z.ZodType>
	>;
