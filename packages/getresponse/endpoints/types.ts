import type { z } from 'zod';
import {
	getresponseInputSchemas,
	getresponseOutputSchemas,
} from './openapi-schema';
import type { GetResponseOperationInputs } from './operation-types';
import type { GetResponseOutputs } from './paging';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`abTests.cancel`, `abTests.chooseWinner`).

export type GetResponseEndpointInputs = GetResponseOperationInputs;
export type GetResponseEndpointOutputs = GetResponseOutputs;

export type {
	GetResponseJsonValue,
	GetResponseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GetResponseEndpointInputSchemas =
	getresponseInputSchemas as unknown as Readonly<
		Record<keyof GetResponseEndpointInputs, z.ZodType>
	>;

export const GetResponseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	getresponseOutputSchemas as unknown as Readonly<
		Record<keyof GetResponseEndpointOutputs, z.ZodType>
	>;
