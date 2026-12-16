import type { z } from 'zod';
import {
	coinrankingInputSchemas,
	coinrankingOutputSchemas,
} from './openapi-schema';
import type {
	CoinrankingOperationInputs,
	CoinrankingOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CoinrankingEndpointInputs = CoinrankingOperationInputs;
export type CoinrankingEndpointOutputs = CoinrankingOperationOutputs;

export type {
	CoinrankingJsonValue,
	CoinrankingOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CoinrankingEndpointInputSchemas =
	coinrankingInputSchemas as unknown as Readonly<
		Record<keyof CoinrankingEndpointInputs, z.ZodType>
	>;

export const CoinrankingEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	coinrankingOutputSchemas as unknown as Readonly<
		Record<keyof CoinrankingEndpointOutputs, z.ZodType>
	>;
