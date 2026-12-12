import type { z } from 'zod';
import {
	dropleadsInputSchemas,
	dropleadsOutputSchemas,
} from './openapi-schema';
import type {
	DropleadsOperationInputs,
	DropleadsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`companies.count.create`, `invoices.list`).

export type DropleadsEndpointInputs = DropleadsOperationInputs;
export type DropleadsEndpointOutputs = DropleadsOperationOutputs;

export type {
	DropleadsJsonValue,
	DropleadsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DropleadsEndpointInputSchemas =
	dropleadsInputSchemas as unknown as Readonly<
		Record<keyof DropleadsEndpointInputs, z.ZodType>
	>;

export const DropleadsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	dropleadsOutputSchemas as unknown as Readonly<
		Record<keyof DropleadsEndpointOutputs, z.ZodType>
	>;
