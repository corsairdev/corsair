import type { z } from 'zod';
import {
	redditAdsInputSchemas,
	redditAdsOutputSchemas,
} from './openapi-schema';
import type {
	RedditAdsOperationInputs,
	RedditAdsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name.

export type RedditAdsEndpointInputs = RedditAdsOperationInputs;
export type RedditAdsEndpointOutputs = RedditAdsOperationOutputs;

export type {
	RedditAdsJsonValue,
	RedditAdsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const RedditAdsEndpointInputSchemas =
	redditAdsInputSchemas as unknown as Readonly<
		Record<keyof RedditAdsEndpointInputs, z.ZodType>
	>;

export const RedditAdsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	redditAdsOutputSchemas as unknown as Readonly<
		Record<keyof RedditAdsEndpointOutputs, z.ZodType>
	>;
