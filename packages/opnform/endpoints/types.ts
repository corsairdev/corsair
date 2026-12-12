import type { z } from 'zod';
import { opnformInputSchemas, opnformOutputSchemas } from './openapi-schema';
import type {
	OpnFormOperationInputs,
	OpnFormOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`forms.delete.create`, `invoices.list`).

export type OpnFormEndpointInputs = OpnFormOperationInputs;
export type OpnFormEndpointOutputs = OpnFormOperationOutputs;

export type {
	OpnFormJsonValue,
	OpnFormOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const OpnFormEndpointInputSchemas =
	opnformInputSchemas as unknown as Readonly<
		Record<keyof OpnFormEndpointInputs, z.ZodType>
	>;

export const OpnFormEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	opnformOutputSchemas as unknown as Readonly<
		Record<keyof OpnFormEndpointOutputs, z.ZodType>
	>;
