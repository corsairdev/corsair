import type { z } from 'zod';
import { lumosInputSchemas, lumosOutputSchemas } from './openapi-schema';
import type {
	LumosOperationInputs,
	LumosOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accessPolicies.createDraft.create`, `invoices.list`).

export type LumosEndpointInputs = LumosOperationInputs;
export type LumosEndpointOutputs = LumosOperationOutputs;

export type {
	LumosJsonValue,
	LumosOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LumosEndpointInputSchemas =
	lumosInputSchemas as unknown as Readonly<
		Record<keyof LumosEndpointInputs, z.ZodType>
	>;

export const LumosEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	lumosOutputSchemas as unknown as Readonly<
		Record<keyof LumosEndpointOutputs, z.ZodType>
	>;
