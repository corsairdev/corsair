import type { z } from 'zod';
import {
	bidsketchInputSchemas,
	bidsketchOutputSchemas,
} from './openapi-schema';
import type {
	BidsketchOperationInputs,
	BidsketchOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`clients.delete.create`, `invoices.list`).

export type BidsketchEndpointInputs = BidsketchOperationInputs;
export type BidsketchEndpointOutputs = BidsketchOperationOutputs;

export type {
	BidsketchJsonValue,
	BidsketchOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BidsketchEndpointInputSchemas =
	bidsketchInputSchemas as unknown as Readonly<
		Record<keyof BidsketchEndpointInputs, z.ZodType>
	>;

export const BidsketchEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	bidsketchOutputSchemas as unknown as Readonly<
		Record<keyof BidsketchEndpointOutputs, z.ZodType>
	>;
