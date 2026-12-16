import type { z } from 'zod';
import { getxapiInputSchemas, getxapiOutputSchemas } from './openapi-schema';
import type {
	GetxapiOperationInputs,
	GetxapiOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Getxapi operation name.

export type GetxapiEndpointInputs = GetxapiOperationInputs;
export type GetxapiEndpointOutputs = GetxapiOperationOutputs;

export type {
	GetxapiJsonValue,
	GetxapiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const GetxapiEndpointInputSchemas =
	getxapiInputSchemas as unknown as Readonly<
		Record<keyof GetxapiEndpointInputs, z.ZodType>
	>;

export const GetxapiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	getxapiOutputSchemas as unknown as Readonly<
		Record<keyof GetxapiEndpointOutputs, z.ZodType>
	>;
