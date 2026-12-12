import type { z } from 'zod';
import { zettleInputSchemas, zettleOutputSchemas } from './openapi-schema';
import type {
	ZettleOperationInputs,
	ZettleOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`finance.getBalance.create`, `invoices.list`).

export type ZettleEndpointInputs = ZettleOperationInputs;
export type ZettleEndpointOutputs = ZettleOperationOutputs;

export type {
	ZettleJsonValue,
	ZettleOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZettleEndpointInputSchemas =
	zettleInputSchemas as unknown as Readonly<
		Record<keyof ZettleEndpointInputs, z.ZodType>
	>;

export const ZettleEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zettleOutputSchemas as unknown as Readonly<
		Record<keyof ZettleEndpointOutputs, z.ZodType>
	>;
