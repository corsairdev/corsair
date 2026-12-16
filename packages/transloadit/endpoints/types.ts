import type { z } from 'zod';
import {
	transloaditInputSchemas,
	transloaditOutputSchemas,
} from './openapi-schema';
import type {
	TransloaditOperationInputs,
	TransloaditOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type TransloaditEndpointInputs = TransloaditOperationInputs;
export type TransloaditEndpointOutputs = TransloaditOperationOutputs;

export type {
	TransloaditJsonValue,
	TransloaditOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TransloaditEndpointInputSchemas =
	transloaditInputSchemas as unknown as Readonly<
		Record<keyof TransloaditEndpointInputs, z.ZodType>
	>;

export const TransloaditEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	transloaditOutputSchemas as unknown as Readonly<
		Record<keyof TransloaditEndpointOutputs, z.ZodType>
	>;
