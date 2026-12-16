import type { z } from 'zod';
import {
	paylocityInputSchemas,
	paylocityOutputSchemas,
} from './openapi-schema';
import type {
	PaylocityOperationInputs,
	PaylocityOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Paylocity operation name.

export type PaylocityEndpointInputs = PaylocityOperationInputs;
export type PaylocityEndpointOutputs = PaylocityOperationOutputs;

export type {
	PaylocityJsonValue,
	PaylocityOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PaylocityEndpointInputSchemas =
	paylocityInputSchemas as unknown as Readonly<
		Record<keyof PaylocityEndpointInputs, z.ZodType>
	>;

export const PaylocityEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	paylocityOutputSchemas as unknown as Readonly<
		Record<keyof PaylocityEndpointOutputs, z.ZodType>
	>;
