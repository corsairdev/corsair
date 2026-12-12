import type { z } from 'zod';
import { dayforceInputSchemas, dayforceOutputSchemas } from './openapi-schema';
import type {
	DayforceOperationInputs,
	DayforceOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`contactInformationTypes.get.create`, `invoices.list`).

export type DayforceEndpointInputs = DayforceOperationInputs;
export type DayforceEndpointOutputs = DayforceOperationOutputs;

export type {
	DayforceJsonValue,
	DayforceOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DayforceEndpointInputSchemas =
	dayforceInputSchemas as unknown as Readonly<
		Record<keyof DayforceEndpointInputs, z.ZodType>
	>;

export const DayforceEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	dayforceOutputSchemas as unknown as Readonly<
		Record<keyof DayforceEndpointOutputs, z.ZodType>
	>;
