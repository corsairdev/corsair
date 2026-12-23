import type { z } from 'zod';
import {
	postgridverifyInputSchemas,
	postgridverifyOutputSchemas,
} from './openapi-schema';
import type {
	PostGridVerifyOperationInputs,
	PostGridVerifyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`bulkLists.get.create`, `invoices.list`).

export type PostGridVerifyEndpointInputs = PostGridVerifyOperationInputs;
export type PostGridVerifyEndpointOutputs = PostGridVerifyOperationOutputs;

export type {
	PostGridVerifyJsonValue,
	PostGridVerifyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PostGridVerifyEndpointInputSchemas =
	postgridverifyInputSchemas as unknown as Readonly<
		Record<keyof PostGridVerifyEndpointInputs, z.ZodType>
	>;

export const PostGridVerifyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	postgridverifyOutputSchemas as unknown as Readonly<
		Record<keyof PostGridVerifyEndpointOutputs, z.ZodType>
	>;
