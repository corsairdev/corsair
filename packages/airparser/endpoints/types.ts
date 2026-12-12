import type { z } from 'zod';
import {
	airparserInputSchemas,
	airparserOutputSchemas,
} from './openapi-schema';
import type {
	AirparserOperationInputs,
	AirparserOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`documents.get.create`, `invoices.list`).

export type AirparserEndpointInputs = AirparserOperationInputs;
export type AirparserEndpointOutputs = AirparserOperationOutputs;

export type {
	AirparserJsonValue,
	AirparserOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AirparserEndpointInputSchemas =
	airparserInputSchemas as unknown as Readonly<
		Record<keyof AirparserEndpointInputs, z.ZodType>
	>;

export const AirparserEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	airparserOutputSchemas as unknown as Readonly<
		Record<keyof AirparserEndpointOutputs, z.ZodType>
	>;
