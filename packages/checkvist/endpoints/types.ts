import type { z } from 'zod';
import {
	checkvistInputSchemas,
	checkvistOutputSchemas,
} from './openapi-schema';
import type {
	CheckvistOperationInputs,
	CheckvistOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`checklists.delete.create`, `invoices.list`).

export type CheckvistEndpointInputs = CheckvistOperationInputs;
export type CheckvistEndpointOutputs = CheckvistOperationOutputs;

export type {
	CheckvistJsonValue,
	CheckvistOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CheckvistEndpointInputSchemas =
	checkvistInputSchemas as unknown as Readonly<
		Record<keyof CheckvistEndpointInputs, z.ZodType>
	>;

export const CheckvistEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	checkvistOutputSchemas as unknown as Readonly<
		Record<keyof CheckvistEndpointOutputs, z.ZodType>
	>;
