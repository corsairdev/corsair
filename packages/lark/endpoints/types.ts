import type { z } from 'zod';
import { larkInputSchemas, larkOutputSchemas } from './openapi-schema';
import type {
	LarkOperationInputs,
	LarkOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`adminStats.listDepartments`, `adminStats.listUsers`).

export type LarkEndpointInputs = LarkOperationInputs;
export type LarkEndpointOutputs = LarkOperationOutputs;

export type {
	LarkJsonValue,
	LarkOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LarkEndpointInputSchemas = larkInputSchemas as unknown as Readonly<
	Record<keyof LarkEndpointInputs, z.ZodType>
>;

export const LarkEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	larkOutputSchemas as unknown as Readonly<
		Record<keyof LarkEndpointOutputs, z.ZodType>
	>;
