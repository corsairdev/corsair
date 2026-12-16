import type { z } from 'zod';
import {
	revolutbusinessInputSchemas,
	revolutbusinessOutputSchemas,
} from './openapi-schema';
import type {
	RevolutBusinessOperationInputs,
	RevolutBusinessOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accountingCategories.delete.create`, `invoices.list`).

export type RevolutBusinessEndpointInputs = RevolutBusinessOperationInputs;
export type RevolutBusinessEndpointOutputs = RevolutBusinessOperationOutputs;

export type {
	RevolutBusinessJsonValue,
	RevolutBusinessOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const RevolutBusinessEndpointInputSchemas =
	revolutbusinessInputSchemas as unknown as Readonly<
		Record<keyof RevolutBusinessEndpointInputs, z.ZodType>
	>;

export const RevolutBusinessEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	revolutbusinessOutputSchemas as unknown as Readonly<
		Record<keyof RevolutBusinessEndpointOutputs, z.ZodType>
	>;
