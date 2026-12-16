import type { z } from 'zod';
import {
	quicknodeInputSchemas,
	quicknodeOutputSchemas,
} from './openapi-schema';
import type {
	QuickNodeOperationInputs,
	QuickNodeOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`kv.lists.create`, `kv.lists.list`).

export type QuickNodeEndpointInputs = QuickNodeOperationInputs;
export type QuickNodeEndpointOutputs = QuickNodeOperationOutputs;

export type {
	QuickNodeJsonValue,
	QuickNodeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const QuickNodeEndpointInputSchemas =
	quicknodeInputSchemas as unknown as Readonly<
		Record<keyof QuickNodeEndpointInputs, z.ZodType>
	>;

export const QuickNodeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	quicknodeOutputSchemas as unknown as Readonly<
		Record<keyof QuickNodeEndpointOutputs, z.ZodType>
	>;
