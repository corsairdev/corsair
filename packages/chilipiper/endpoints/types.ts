import type { z } from 'zod';
import {
	chilipiperInputSchemas,
	chilipiperOutputSchemas,
} from './openapi-schema';
import type {
	ChiliPiperOperationInputs,
	ChiliPiperOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`assignmentTableDefinitions.create.create`, `invoices.list`).

export type ChiliPiperEndpointInputs = ChiliPiperOperationInputs;
export type ChiliPiperEndpointOutputs = ChiliPiperOperationOutputs;

export type {
	ChiliPiperJsonValue,
	ChiliPiperOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ChiliPiperEndpointInputSchemas =
	chilipiperInputSchemas as unknown as Readonly<
		Record<keyof ChiliPiperEndpointInputs, z.ZodType>
	>;

export const ChiliPiperEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	chilipiperOutputSchemas as unknown as Readonly<
		Record<keyof ChiliPiperEndpointOutputs, z.ZodType>
	>;
