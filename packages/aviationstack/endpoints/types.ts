import type { z } from 'zod';
import {
	aviationstackInputSchemas,
	aviationstackOutputSchemas,
} from './openapi-schema';
import type {
	AviationstackOperationInputs,
	AviationstackOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type AviationstackEndpointInputs = AviationstackOperationInputs;
export type AviationstackEndpointOutputs = AviationstackOperationOutputs;

export type {
	AviationstackJsonValue,
	AviationstackOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AviationstackEndpointInputSchemas =
	aviationstackInputSchemas as unknown as Readonly<
		Record<keyof AviationstackEndpointInputs, z.ZodType>
	>;

export const AviationstackEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	aviationstackOutputSchemas as unknown as Readonly<
		Record<keyof AviationstackEndpointOutputs, z.ZodType>
	>;
