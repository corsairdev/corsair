import type { z } from 'zod';
import { hiveInputSchemas, hiveOutputSchemas } from './openapi-schema';
import type {
	HiveOperationInputs,
	HiveOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type HiveEndpointInputs = HiveOperationInputs;
export type HiveEndpointOutputs = HiveOperationOutputs;

export type {
	HiveJsonValue,
	HiveOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HiveEndpointInputSchemas = hiveInputSchemas as unknown as Readonly<
	Record<keyof HiveEndpointInputs, z.ZodType>
>;

export const HiveEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	hiveOutputSchemas as unknown as Readonly<
		Record<keyof HiveEndpointOutputs, z.ZodType>
	>;
