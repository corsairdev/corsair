import type { z } from 'zod';
import {
	simplelocalizeInputSchemas,
	simplelocalizeOutputSchemas,
} from './openapi-schema';
import type {
	SimpleLocalizeOperationInputs,
	SimpleLocalizeOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`tags.create`, `tags.list`).

export type SimpleLocalizeEndpointInputs = SimpleLocalizeOperationInputs;
export type SimpleLocalizeEndpointOutputs = SimpleLocalizeOperationOutputs;

export type {
	SimpleLocalizeJsonValue,
	SimpleLocalizeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SimpleLocalizeEndpointInputSchemas =
	simplelocalizeInputSchemas as unknown as Readonly<
		Record<keyof SimpleLocalizeEndpointInputs, z.ZodType>
	>;

export const SimpleLocalizeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	simplelocalizeOutputSchemas as unknown as Readonly<
		Record<keyof SimpleLocalizeEndpointOutputs, z.ZodType>
	>;
