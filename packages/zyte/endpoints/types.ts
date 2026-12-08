import type { z } from 'zod';
import { zyteInputSchemas, zyteOutputSchemas } from './openapi-schema';
import type {
	ZyteOperationInputs,
	ZyteOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ZyteEndpointInputs = ZyteOperationInputs;
export type ZyteEndpointOutputs = ZyteOperationOutputs;

export type {
	ZyteJsonValue,
	ZyteOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ZyteEndpointInputSchemas = zyteInputSchemas as unknown as Readonly<
	Record<keyof ZyteEndpointInputs, z.ZodType>
>;

export const ZyteEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	zyteOutputSchemas as unknown as Readonly<
		Record<keyof ZyteEndpointOutputs, z.ZodType>
	>;
