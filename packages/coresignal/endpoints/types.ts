import type { z } from 'zod';
import {
	coresignalInputSchemas,
	coresignalOutputSchemas,
} from './openapi-schema';
import type {
	CoresignalOperationInputs,
	CoresignalOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`agenticSearch.search`, `agenticSearch.search`).

export type CoresignalEndpointInputs = CoresignalOperationInputs;
export type CoresignalEndpointOutputs = CoresignalOperationOutputs;

export type {
	CoresignalJsonValue,
	CoresignalOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CoresignalEndpointInputSchemas =
	coresignalInputSchemas as unknown as Readonly<
		Record<keyof CoresignalEndpointInputs, z.ZodType>
	>;

export const CoresignalEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	coresignalOutputSchemas as unknown as Readonly<
		Record<keyof CoresignalEndpointOutputs, z.ZodType>
	>;
