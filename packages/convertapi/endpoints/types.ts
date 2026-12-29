import type { z } from 'zod';
import {
	convertapiInputSchemas,
	convertapiOutputSchemas,
} from './openapi-schema';
import type {
	ConvertapiOperationInputs,
	ConvertapiOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`files.delete.create`, `invoices.list`).

export type ConvertapiEndpointInputs = ConvertapiOperationInputs;
export type ConvertapiEndpointOutputs = ConvertapiOperationOutputs;

export type {
	ConvertapiJsonValue,
	ConvertapiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ConvertapiEndpointInputSchemas =
	convertapiInputSchemas as unknown as Readonly<
		Record<keyof ConvertapiEndpointInputs, z.ZodType>
	>;

export const ConvertapiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	convertapiOutputSchemas as unknown as Readonly<
		Record<keyof ConvertapiEndpointOutputs, z.ZodType>
	>;
