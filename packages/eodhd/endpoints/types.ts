import type { z } from 'zod';
import { eodhdInputSchemas, eodhdOutputSchemas } from './openapi-schema';
import type {
	EodhdOperationInputs,
	EodhdOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type EodhdEndpointInputs = EodhdOperationInputs;
export type EodhdEndpointOutputs = EodhdOperationOutputs;

export type {
	EodhdJsonValue,
	EodhdOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EodhdEndpointInputSchemas =
	eodhdInputSchemas as unknown as Readonly<
		Record<keyof EodhdEndpointInputs, z.ZodType>
	>;

export const EodhdEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	eodhdOutputSchemas as unknown as Readonly<
		Record<keyof EodhdEndpointOutputs, z.ZodType>
	>;
