import type { z } from 'zod';
import {
	conductoroneInputSchemas,
	conductoroneOutputSchemas,
} from './openapi-schema';
import type {
	ConductoroneOperationInputs,
	ConductoroneOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`appUsers.list.create`, `invoices.list`).

export type ConductoroneEndpointInputs = ConductoroneOperationInputs;
export type ConductoroneEndpointOutputs = ConductoroneOperationOutputs;

export type {
	ConductoroneJsonValue,
	ConductoroneOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ConductoroneEndpointInputSchemas =
	conductoroneInputSchemas as unknown as Readonly<
		Record<keyof ConductoroneEndpointInputs, z.ZodType>
	>;

export const ConductoroneEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	conductoroneOutputSchemas as unknown as Readonly<
		Record<keyof ConductoroneEndpointOutputs, z.ZodType>
	>;
