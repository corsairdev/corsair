import type { z } from 'zod';
import {
	coingeckoInputSchemas,
	coingeckoOutputSchemas,
} from './openapi-schema';
import type {
	CoinGeckoOperationInputs,
	CoinGeckoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CoinGeckoEndpointInputs = CoinGeckoOperationInputs;
export type CoinGeckoEndpointOutputs = CoinGeckoOperationOutputs;

export type {
	CoinGeckoJsonValue,
	CoinGeckoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CoinGeckoEndpointInputSchemas =
	coingeckoInputSchemas as unknown as Readonly<
		Record<keyof CoinGeckoEndpointInputs, z.ZodType>
	>;

export const CoinGeckoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	coingeckoOutputSchemas as unknown as Readonly<
		Record<keyof CoinGeckoEndpointOutputs, z.ZodType>
	>;
