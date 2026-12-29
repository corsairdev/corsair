import type { z } from 'zod';
import { copperInputSchemas, copperOutputSchemas } from './openapi-schema';
import type {
	CopperOperationInputs,
	CopperOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CopperEndpointInputs = CopperOperationInputs;
export type CopperEndpointOutputs = CopperOperationOutputs;

export type {
	CopperJsonValue,
	CopperOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CopperEndpointInputSchemas =
	copperInputSchemas as unknown as Readonly<
		Record<keyof CopperEndpointInputs, z.ZodType>
	>;

export const CopperEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	copperOutputSchemas as unknown as Readonly<
		Record<keyof CopperEndpointOutputs, z.ZodType>
	>;
