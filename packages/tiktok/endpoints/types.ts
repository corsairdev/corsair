import type { z } from 'zod';
import { tiktokInputSchemas, tiktokOutputSchemas } from './openapi-schema';
import type {
	TikTokOperationInputs,
	TikTokOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`videos.list`).

export type TikTokEndpointInputs = TikTokOperationInputs;
export type TikTokEndpointOutputs = TikTokOperationOutputs;

export type {
	TikTokJsonValue,
	TikTokOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TikTokEndpointInputSchemas =
	tiktokInputSchemas as unknown as Readonly<
		Record<keyof TikTokEndpointInputs, z.ZodType>
	>;

export const TikTokEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	tiktokOutputSchemas as unknown as Readonly<
		Record<keyof TikTokEndpointOutputs, z.ZodType>
	>;
