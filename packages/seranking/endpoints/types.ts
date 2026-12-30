import type { z } from 'zod';
import {
	serankingInputSchemas,
	serankingOutputSchemas,
} from './openapi-schema';
import type {
	SeRankingOperationInputs,
	SeRankingOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getSubscription`, `serp.listTasks`).

export type SeRankingEndpointInputs = SeRankingOperationInputs;
export type SeRankingEndpointOutputs = SeRankingOperationOutputs;

export type {
	SeRankingJsonValue,
	SeRankingOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SeRankingEndpointInputSchemas =
	serankingInputSchemas as unknown as Readonly<
		Record<keyof SeRankingEndpointInputs, z.ZodType>
	>;

export const SeRankingEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	serankingOutputSchemas as unknown as Readonly<
		Record<keyof SeRankingEndpointOutputs, z.ZodType>
	>;
