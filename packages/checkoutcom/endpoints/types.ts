import type { z } from 'zod';
import {
	checkoutComInputSchemas,
	checkoutComResultSchemas,
} from './openapi-schema';
import type {
	CheckoutComOperationInputs,
	CheckoutComOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name.

export type CheckoutComEndpointInputs = CheckoutComOperationInputs;
export type CheckoutComEndpointOutputs = CheckoutComOperationOutputs;

export type {
	CheckoutComJsonValue,
	CheckoutComOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CheckoutComEndpointInputSchemas =
	checkoutComInputSchemas as unknown as Readonly<
		Record<keyof CheckoutComEndpointInputs, z.ZodType>
	>;

/** What each operation resolves with: the documented answer, no data, or (for a write) a landed write. */
export const CheckoutComEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	checkoutComResultSchemas as unknown as Readonly<
		Record<keyof CheckoutComEndpointOutputs, z.ZodType>
	>;
