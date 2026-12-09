import type { z } from 'zod';
import {
	crawlbaseInputSchemas,
	crawlbaseOutputSchemas,
} from './openapi-schema';
import type {
	CrawlbaseOperationInputs,
	CrawlbaseOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getUsage`, `userAgents.getRandom`).

export type CrawlbaseEndpointInputs = CrawlbaseOperationInputs;
export type CrawlbaseEndpointOutputs = CrawlbaseOperationOutputs;

export type {
	CrawlbaseJsonValue,
	CrawlbaseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CrawlbaseEndpointInputSchemas =
	crawlbaseInputSchemas as unknown as Readonly<
		Record<keyof CrawlbaseEndpointInputs, z.ZodType>
	>;

export const CrawlbaseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	crawlbaseOutputSchemas as unknown as Readonly<
		Record<keyof CrawlbaseEndpointOutputs, z.ZodType>
	>;
