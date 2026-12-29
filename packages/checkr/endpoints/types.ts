import type { z } from 'zod';
import { checkrInputSchemas, checkrOutputSchemas } from './openapi-schema';
import type {
	CheckrOperationInputs,
	CheckrOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.create`, `account.get`).

export type CheckrEndpointInputs = CheckrOperationInputs;
export type CheckrEndpointOutputs = CheckrOperationOutputs;

export type {
	CheckrJsonValue,
	CheckrOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CheckrEndpointInputSchemas =
	checkrInputSchemas as unknown as Readonly<
		Record<keyof CheckrEndpointInputs, z.ZodType>
	>;

export const CheckrEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	checkrOutputSchemas as unknown as Readonly<
		Record<keyof CheckrEndpointOutputs, z.ZodType>
	>;
