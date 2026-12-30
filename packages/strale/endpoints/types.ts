import type { z } from 'zod';
import { straleInputSchemas, straleOutputSchemas } from './openapi-schema';
import type {
	StraleOperationInputs,
	StraleOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`apiKeys.revoke.create`, `invoices.list`).

export type StraleEndpointInputs = StraleOperationInputs;
export type StraleEndpointOutputs = StraleOperationOutputs;

export type {
	StraleJsonValue,
	StraleOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const StraleEndpointInputSchemas =
	straleInputSchemas as unknown as Readonly<
		Record<keyof StraleEndpointInputs, z.ZodType>
	>;

export const StraleEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	straleOutputSchemas as unknown as Readonly<
		Record<keyof StraleEndpointOutputs, z.ZodType>
	>;
