import type { z } from 'zod';
import { spendeskInputSchemas, spendeskOutputSchemas } from './openapi-schema';
import type {
	SpendeskOperationInputs,
	SpendeskOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.archive.create`, `invoices.list`).

export type SpendeskEndpointInputs = SpendeskOperationInputs;
export type SpendeskEndpointOutputs = SpendeskOperationOutputs;

export type {
	SpendeskJsonValue,
	SpendeskOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SpendeskEndpointInputSchemas =
	spendeskInputSchemas as unknown as Readonly<
		Record<keyof SpendeskEndpointInputs, z.ZodType>
	>;

export const SpendeskEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	spendeskOutputSchemas as unknown as Readonly<
		Record<keyof SpendeskEndpointOutputs, z.ZodType>
	>;
