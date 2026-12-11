import type { z } from 'zod';
import { etsyInputSchemas, etsyOutputSchemas } from './openapi-schema';
import type {
	EtsyOperationInputs,
	EtsyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`economicOperators.create`, `economicOperators.list`).

export type EtsyEndpointInputs = EtsyOperationInputs;
export type EtsyEndpointOutputs = EtsyOperationOutputs;

export type {
	EtsyJsonValue,
	EtsyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EtsyEndpointInputSchemas = etsyInputSchemas as unknown as Readonly<
	Record<keyof EtsyEndpointInputs, z.ZodType>
>;

export const EtsyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	etsyOutputSchemas as unknown as Readonly<
		Record<keyof EtsyEndpointOutputs, z.ZodType>
	>;
