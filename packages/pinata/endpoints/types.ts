import type { z } from 'zod';
import { pinataInputSchemas, pinataOutputSchemas } from './openapi-schema';
import type {
	PinataOperationInputs,
	PinataOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type PinataEndpointInputs = PinataOperationInputs;
export type PinataEndpointOutputs = PinataOperationOutputs;

export type {
	PinataJsonValue,
	PinataOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PinataEndpointInputSchemas =
	pinataInputSchemas as unknown as Readonly<
		Record<keyof PinataEndpointInputs, z.ZodType>
	>;

export const PinataEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pinataOutputSchemas as unknown as Readonly<
		Record<keyof PinataEndpointOutputs, z.ZodType>
	>;
