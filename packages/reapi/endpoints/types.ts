import type { z } from 'zod';
import { reapiInputSchemas, reapiOutputSchemas } from './openapi-schema';
import type {
	ReapiOperationInputs,
	ReapiOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Reapi operation name.

export type ReapiEndpointInputs = ReapiOperationInputs;
export type ReapiEndpointOutputs = ReapiOperationOutputs;

export type {
	ReapiJsonValue,
	ReapiOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ReapiEndpointInputSchemas =
	reapiInputSchemas as unknown as Readonly<
		Record<keyof ReapiEndpointInputs, z.ZodType>
	>;

export const ReapiEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	reapiOutputSchemas as unknown as Readonly<
		Record<keyof ReapiEndpointOutputs, z.ZodType>
	>;
