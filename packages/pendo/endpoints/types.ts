import type { z } from 'zod';
import { pendoInputSchemas, pendoOutputSchemas } from './openapi-schema';
import type {
	PendoOperationInputs,
	PendoOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type PendoEndpointInputs = PendoOperationInputs;
export type PendoEndpointOutputs = PendoOperationOutputs;

export type {
	PendoJsonValue,
	PendoOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PendoEndpointInputSchemas =
	pendoInputSchemas as unknown as Readonly<
		Record<keyof PendoEndpointInputs, z.ZodType>
	>;

export const PendoEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pendoOutputSchemas as unknown as Readonly<
		Record<keyof PendoEndpointOutputs, z.ZodType>
	>;
