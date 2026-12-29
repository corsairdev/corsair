import type { z } from 'zod';
import {
	fundmomentumInputSchemas,
	fundmomentumOutputSchemas,
} from './openapi-schema';
import type {
	FundmomentumOperationInputs,
	FundmomentumOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getAgent.create`, `invoices.list`).

export type FundmomentumEndpointInputs = FundmomentumOperationInputs;
export type FundmomentumEndpointOutputs = FundmomentumOperationOutputs;

export type {
	FundmomentumJsonValue,
	FundmomentumOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FundmomentumEndpointInputSchemas =
	fundmomentumInputSchemas as unknown as Readonly<
		Record<keyof FundmomentumEndpointInputs, z.ZodType>
	>;

export const FundmomentumEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	fundmomentumOutputSchemas as unknown as Readonly<
		Record<keyof FundmomentumEndpointOutputs, z.ZodType>
	>;
