import type { z } from 'zod';
import {
	zohopeopleInputSchemas,
	zohopeopleOutputSchemas,
} from './openapi-schema';
import type {
	ZohoPeopleOperationInputs,
	ZohoPeopleOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZohoPeopleEndpointInputs = ZohoPeopleOperationInputs;
export type ZohoPeopleEndpointOutputs = ZohoPeopleOperationOutputs;

export type {
	ZohoPeopleJsonValue,
	ZohoPeopleOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZohoPeopleEndpointInputSchemas =
	zohopeopleInputSchemas as unknown as Readonly<
		Record<keyof ZohoPeopleEndpointInputs, z.ZodType>
	>;

export const ZohoPeopleEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zohopeopleOutputSchemas as unknown as Readonly<
		Record<keyof ZohoPeopleEndpointOutputs, z.ZodType>
	>;
