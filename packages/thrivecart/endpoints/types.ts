import type { z } from 'zod';
import {
	thrivecartInputSchemas,
	thrivecartOutputSchemas,
} from './openapi-schema';
import type {
	ThrivecartOperationInputs,
	ThrivecartOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`affiliates.approve.create`, `invoices.list`).

export type ThrivecartEndpointInputs = ThrivecartOperationInputs;
export type ThrivecartEndpointOutputs = ThrivecartOperationOutputs;

export type {
	ThrivecartJsonValue,
	ThrivecartOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ThrivecartEndpointInputSchemas =
	thrivecartInputSchemas as unknown as Readonly<
		Record<keyof ThrivecartEndpointInputs, z.ZodType>
	>;

export const ThrivecartEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	thrivecartOutputSchemas as unknown as Readonly<
		Record<keyof ThrivecartEndpointOutputs, z.ZodType>
	>;
