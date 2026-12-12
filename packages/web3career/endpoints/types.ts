import type { z } from 'zod';
import {
	web3careerInputSchemas,
	web3careerOutputSchemas,
} from './openapi-schema';
import type {
	Web3CareerOperationInputs,
	Web3CareerOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Web3Career operation name.

export type Web3CareerEndpointInputs = Web3CareerOperationInputs;
export type Web3CareerEndpointOutputs = Web3CareerOperationOutputs;

export type {
	Web3CareerJsonValue,
	Web3CareerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const Web3CareerEndpointInputSchemas =
	web3careerInputSchemas as unknown as Readonly<
		Record<keyof Web3CareerEndpointInputs, z.ZodType>
	>;

export const Web3CareerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	web3careerOutputSchemas as unknown as Readonly<
		Record<keyof Web3CareerEndpointOutputs, z.ZodType>
	>;
