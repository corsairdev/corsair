import type { z } from 'zod';
import { tipaltiInputSchemas, tipaltiOutputSchemas } from './openapi-schema';
import type {
	TipaltiOperationInputs,
	TipaltiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`customFields.createValueOption`, `customFields.get`).

export type TipaltiEndpointInputs = TipaltiOperationInputs;
export type TipaltiEndpointOutputs = TipaltiOperationOutputs;

export type {
	TipaltiJsonValue,
	TipaltiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TipaltiEndpointInputSchemas =
	tipaltiInputSchemas as unknown as Readonly<
		Record<keyof TipaltiEndpointInputs, z.ZodType>
	>;

export const TipaltiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	tipaltiOutputSchemas as unknown as Readonly<
		Record<keyof TipaltiEndpointOutputs, z.ZodType>
	>;
