import type { z } from 'zod';
import {
	surecontactInputSchemas,
	surecontactOutputSchemas,
} from './openapi-schema';
import type {
	SurecontactOperationInputs,
	SurecontactOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`automations.get.create`, `invoices.list`).

export type SurecontactEndpointInputs = SurecontactOperationInputs;
export type SurecontactEndpointOutputs = SurecontactOperationOutputs;

export type {
	SurecontactJsonValue,
	SurecontactOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SurecontactEndpointInputSchemas =
	surecontactInputSchemas as unknown as Readonly<
		Record<keyof SurecontactEndpointInputs, z.ZodType>
	>;

export const SurecontactEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	surecontactOutputSchemas as unknown as Readonly<
		Record<keyof SurecontactEndpointOutputs, z.ZodType>
	>;
