import type { z } from 'zod';
import {
	circlebackInputSchemas,
	circlebackOutputSchemas,
} from './openapi-schema';
import type {
	CirclebackOperationInputs,
	CirclebackOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`actionItems.delete.create`, `invoices.list`).

export type CirclebackEndpointInputs = CirclebackOperationInputs;
export type CirclebackEndpointOutputs = CirclebackOperationOutputs;

export type {
	CirclebackJsonValue,
	CirclebackOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CirclebackEndpointInputSchemas =
	circlebackInputSchemas as unknown as Readonly<
		Record<keyof CirclebackEndpointInputs, z.ZodType>
	>;

export const CirclebackEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	circlebackOutputSchemas as unknown as Readonly<
		Record<keyof CirclebackEndpointOutputs, z.ZodType>
	>;
