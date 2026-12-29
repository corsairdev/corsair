import type { z } from 'zod';
import { pigmentInputSchemas, pigmentOutputSchemas } from './openapi-schema';
import type {
	PigmentOperationInputs,
	PigmentOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`dataFlows.getStatus.create`, `invoices.list`).

export type PigmentEndpointInputs = PigmentOperationInputs;
export type PigmentEndpointOutputs = PigmentOperationOutputs;

export type {
	PigmentJsonValue,
	PigmentOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PigmentEndpointInputSchemas =
	pigmentInputSchemas as unknown as Readonly<
		Record<keyof PigmentEndpointInputs, z.ZodType>
	>;

export const PigmentEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pigmentOutputSchemas as unknown as Readonly<
		Record<keyof PigmentEndpointOutputs, z.ZodType>
	>;
