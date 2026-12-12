import type { z } from 'zod';
import { hitpayInputSchemas, hitpayOutputSchemas } from './openapi-schema';
import type {
	HitPayOperationInputs,
	HitPayOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`balances.emailTransactionsExport.create`, `invoices.list`).

export type HitPayEndpointInputs = HitPayOperationInputs;
export type HitPayEndpointOutputs = HitPayOperationOutputs;

export type {
	HitPayJsonValue,
	HitPayOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HitPayEndpointInputSchemas =
	hitpayInputSchemas as unknown as Readonly<
		Record<keyof HitPayEndpointInputs, z.ZodType>
	>;

export const HitPayEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	hitpayOutputSchemas as unknown as Readonly<
		Record<keyof HitPayEndpointOutputs, z.ZodType>
	>;
