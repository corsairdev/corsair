import type { z } from 'zod';
import { shoplineInputSchemas, shoplineOutputSchemas } from './openapi-schema';
import type {
	ShoplineOperationInputs,
	ShoplineOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`access.deleteAnAccessToken.create`, `invoices.list`).

export type ShoplineEndpointInputs = ShoplineOperationInputs;
export type ShoplineEndpointOutputs = ShoplineOperationOutputs;

export type {
	ShoplineJsonValue,
	ShoplineOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ShoplineEndpointInputSchemas =
	shoplineInputSchemas as unknown as Readonly<
		Record<keyof ShoplineEndpointInputs, z.ZodType>
	>;

export const ShoplineEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	shoplineOutputSchemas as unknown as Readonly<
		Record<keyof ShoplineEndpointOutputs, z.ZodType>
	>;
