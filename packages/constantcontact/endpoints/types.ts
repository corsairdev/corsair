import type { z } from 'zod';
import {
	constantcontactInputSchemas,
	constantcontactOutputSchemas,
} from './openapi-schema';
import type {
	ConstantContactOperationInputs,
	ConstantContactOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type ConstantContactEndpointInputs = ConstantContactOperationInputs;
export type ConstantContactEndpointOutputs = ConstantContactOperationOutputs;

export type {
	ConstantContactJsonValue,
	ConstantContactOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ConstantContactEndpointInputSchemas =
	constantcontactInputSchemas as unknown as Readonly<
		Record<keyof ConstantContactEndpointInputs, z.ZodType>
	>;

export const ConstantContactEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	constantcontactOutputSchemas as unknown as Readonly<
		Record<keyof ConstantContactEndpointOutputs, z.ZodType>
	>;
