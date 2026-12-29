import type { z } from 'zod';
import {
	braintreeInputSchemas,
	braintreeOutputSchemas,
} from './openapi-schema';
import type {
	BraintreeOperationInputs,
	BraintreeOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`pulls.reviews.create`, `issues.list`).

export type BraintreeEndpointInputs = BraintreeOperationInputs;
export type BraintreeEndpointOutputs = BraintreeOperationOutputs;

export type {
	BraintreeJsonValue,
	BraintreeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BraintreeEndpointInputSchemas =
	braintreeInputSchemas as unknown as Readonly<
		Record<keyof BraintreeEndpointInputs, z.ZodType>
	>;

export const BraintreeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	braintreeOutputSchemas as unknown as Readonly<
		Record<keyof BraintreeEndpointOutputs, z.ZodType>
	>;
