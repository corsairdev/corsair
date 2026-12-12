import type { z } from 'zod';
import { nmbrsInputSchemas, nmbrsOutputSchemas } from './openapi-schema.js';
import type {
	NmbrsOperationInputs,
	NmbrsOperationOutputs,
} from './operation-types.js';

// Inputs and outputs keyed by their Nmbrs operation name.

export type NmbrsEndpointInputs = NmbrsOperationInputs;
export type NmbrsEndpointOutputs = NmbrsOperationOutputs;

export type {
	NmbrsJsonValue,
	NmbrsOperationId,
} from './operation-types.js';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const NmbrsEndpointInputSchemas =
	nmbrsInputSchemas as unknown as Readonly<
		Record<keyof NmbrsEndpointInputs, z.ZodType>
	>;

export const NmbrsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	nmbrsOutputSchemas as unknown as Readonly<
		Record<keyof NmbrsEndpointOutputs, z.ZodType>
	>;
