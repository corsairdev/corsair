import type { z } from 'zod';
import { jinkoInputSchemas, jinkoOutputSchemas } from './openapi-schema';
import type {
	JinkoOperationInputs,
	JinkoOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Jinko operation name.

export type JinkoEndpointInputs = JinkoOperationInputs;
export type JinkoEndpointOutputs = JinkoOperationOutputs;

export type {
	JinkoJsonValue,
	JinkoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const JinkoEndpointInputSchemas =
	jinkoInputSchemas as unknown as Readonly<
		Record<keyof JinkoEndpointInputs, z.ZodType>
	>;

export const JinkoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	jinkoOutputSchemas as unknown as Readonly<
		Record<keyof JinkoEndpointOutputs, z.ZodType>
	>;
