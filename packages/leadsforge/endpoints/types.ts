import type { z } from 'zod';
import {
	leadsforgeInputSchemas,
	leadsforgeOutputSchemas,
} from './openapi-schema';
import type {
	LeadsforgeOperationInputs,
	LeadsforgeOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getBalance`, `account.getBalance`).

export type LeadsforgeEndpointInputs = LeadsforgeOperationInputs;
export type LeadsforgeEndpointOutputs = LeadsforgeOperationOutputs;

export type {
	LeadsforgeJsonValue,
	LeadsforgeOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LeadsforgeEndpointInputSchemas =
	leadsforgeInputSchemas as unknown as Readonly<
		Record<keyof LeadsforgeEndpointInputs, z.ZodType>
	>;

export const LeadsforgeEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	leadsforgeOutputSchemas as unknown as Readonly<
		Record<keyof LeadsforgeEndpointOutputs, z.ZodType>
	>;
