import type { z } from 'zod';
import {
	wealthboxInputSchemas,
	wealthboxOutputSchemas,
} from './openapi-schema';
import type {
	WealthboxOperationInputs,
	WealthboxOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`categories.list.create`, `invoices.list`).

export type WealthboxEndpointInputs = WealthboxOperationInputs;
export type WealthboxEndpointOutputs = WealthboxOperationOutputs;

export type {
	WealthboxJsonValue,
	WealthboxOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const WealthboxEndpointInputSchemas =
	wealthboxInputSchemas as unknown as Readonly<
		Record<keyof WealthboxEndpointInputs, z.ZodType>
	>;

export const WealthboxEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	wealthboxOutputSchemas as unknown as Readonly<
		Record<keyof WealthboxEndpointOutputs, z.ZodType>
	>;
