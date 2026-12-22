import type { z } from 'zod';
import { digitsInputSchemas, digitsOutputSchemas } from './openapi-schema';
import type {
	DigitsOperationInputs,
	DigitsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`clientEmployees.create.create`, `invoices.list`).

export type DigitsEndpointInputs = DigitsOperationInputs;
export type DigitsEndpointOutputs = DigitsOperationOutputs;

export type {
	DigitsJsonValue,
	DigitsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DigitsEndpointInputSchemas =
	digitsInputSchemas as unknown as Readonly<
		Record<keyof DigitsEndpointInputs, z.ZodType>
	>;

export const DigitsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	digitsOutputSchemas as unknown as Readonly<
		Record<keyof DigitsEndpointOutputs, z.ZodType>
	>;
