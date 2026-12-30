import type { z } from 'zod';
import { mollieInputSchemas, mollieOutputSchemas } from './openapi-schema';
import type {
	MollieOperationInputs,
	MollieOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`balanceTransfers.create`, `balanceTransfers.get`).

export type MollieEndpointInputs = MollieOperationInputs;
export type MollieEndpointOutputs = MollieOperationOutputs;

export type {
	MollieJsonValue,
	MollieOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MollieEndpointInputSchemas =
	mollieInputSchemas as unknown as Readonly<
		Record<keyof MollieEndpointInputs, z.ZodType>
	>;

export const MollieEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	mollieOutputSchemas as unknown as Readonly<
		Record<keyof MollieEndpointOutputs, z.ZodType>
	>;
