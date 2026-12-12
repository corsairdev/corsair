import type { z } from 'zod';
import { blockrunInputSchemas, blockrunOutputSchemas } from './openapi-schema';
import type {
	BlockRunOperationInputs,
	BlockRunOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`images.getResult.create`, `invoices.list`).

export type BlockRunEndpointInputs = BlockRunOperationInputs;
export type BlockRunEndpointOutputs = BlockRunOperationOutputs;

export type {
	BlockRunJsonValue,
	BlockRunOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BlockRunEndpointInputSchemas =
	blockrunInputSchemas as unknown as Readonly<
		Record<keyof BlockRunEndpointInputs, z.ZodType>
	>;

export const BlockRunEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	blockrunOutputSchemas as unknown as Readonly<
		Record<keyof BlockRunEndpointOutputs, z.ZodType>
	>;
