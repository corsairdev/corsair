import type { z } from 'zod';
import { basetenInputSchemas, basetenOutputSchemas } from './openapi-schema';
import type {
	BasetenOperationInputs,
	BasetenOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type BasetenEndpointInputs = BasetenOperationInputs;
export type BasetenEndpointOutputs = BasetenOperationOutputs;

export type {
	BasetenJsonValue,
	BasetenOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BasetenEndpointInputSchemas =
	basetenInputSchemas as unknown as Readonly<
		Record<keyof BasetenEndpointInputs, z.ZodType>
	>;

export const BasetenEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	basetenOutputSchemas as unknown as Readonly<
		Record<keyof BasetenEndpointOutputs, z.ZodType>
	>;
