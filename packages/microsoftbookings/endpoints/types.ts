import type { z } from 'zod';
import {
	microsoftbookingsInputSchemas,
	microsoftbookingsOutputSchemas,
} from './openapi-schema';
import type {
	MicrosoftBookingsOperationInputs,
	MicrosoftBookingsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type MicrosoftBookingsEndpointInputs = MicrosoftBookingsOperationInputs;
export type MicrosoftBookingsEndpointOutputs =
	MicrosoftBookingsOperationOutputs;

export type {
	MicrosoftBookingsJsonValue,
	MicrosoftBookingsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MicrosoftBookingsEndpointInputSchemas =
	microsoftbookingsInputSchemas as unknown as Readonly<
		Record<keyof MicrosoftBookingsEndpointInputs, z.ZodType>
	>;

export const MicrosoftBookingsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	microsoftbookingsOutputSchemas as unknown as Readonly<
		Record<keyof MicrosoftBookingsEndpointOutputs, z.ZodType>
	>;
