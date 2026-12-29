import type { z } from 'zod';
import {
	hackerrankworkInputSchemas,
	hackerrankworkOutputSchemas,
} from './openapi-schema';
import type {
	HackerRankWorkOperationInputs,
	HackerRankWorkOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their HackerRankWork operation name.

export type HackerRankWorkEndpointInputs = HackerRankWorkOperationInputs;
export type HackerRankWorkEndpointOutputs = HackerRankWorkOperationOutputs;

export type {
	HackerRankWorkJsonValue,
	HackerRankWorkOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HackerRankWorkEndpointInputSchemas =
	hackerrankworkInputSchemas as unknown as Readonly<
		Record<keyof HackerRankWorkEndpointInputs, z.ZodType>
	>;

export const HackerRankWorkEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	hackerrankworkOutputSchemas as unknown as Readonly<
		Record<keyof HackerRankWorkEndpointOutputs, z.ZodType>
	>;
