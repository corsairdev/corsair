import type { z } from 'zod';
import {
	tiktokadsInputSchemas,
	tiktokadsOutputSchemas,
} from './openapi-schema';
import type {
	TikTokAdsOperationInputs,
	TikTokAdsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`adGroups.create`, `adGroups.list`).

export type TikTokAdsEndpointInputs = TikTokAdsOperationInputs;
export type TikTokAdsEndpointOutputs = TikTokAdsOperationOutputs;

export type {
	TikTokAdsJsonValue,
	TikTokAdsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TikTokAdsEndpointInputSchemas =
	tiktokadsInputSchemas as unknown as Readonly<
		Record<keyof TikTokAdsEndpointInputs, z.ZodType>
	>;

export const TikTokAdsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	tiktokadsOutputSchemas as unknown as Readonly<
		Record<keyof TikTokAdsEndpointOutputs, z.ZodType>
	>;
