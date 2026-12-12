import type { z } from 'zod';
import { controldInputSchemas, controldOutputSchemas } from './openapi-schema';
import type {
	ControlDOperationInputs,
	ControlDOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`endpoints.delete.create`, `invoices.list`).

export type ControlDEndpointInputs = ControlDOperationInputs;
export type ControlDEndpointOutputs = ControlDOperationOutputs;

export type {
	ControlDJsonValue,
	ControlDOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ControlDEndpointInputSchemas =
	controldInputSchemas as unknown as Readonly<
		Record<keyof ControlDEndpointInputs, z.ZodType>
	>;

export const ControlDEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	controldOutputSchemas as unknown as Readonly<
		Record<keyof ControlDEndpointOutputs, z.ZodType>
	>;
