import type { z } from 'zod';
import {
	employmentheroInputSchemas,
	employmentheroOutputSchemas,
} from './openapi-schema';
import type {
	EmploymentheroOperationInputs,
	EmploymentheroOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Employment Hero operation name.

export type EmploymentheroEndpointInputs = EmploymentheroOperationInputs;
export type EmploymentheroEndpointOutputs = EmploymentheroOperationOutputs;

export type {
	EmploymentheroJsonValue,
	EmploymentheroOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EmploymentheroEndpointInputSchemas =
	employmentheroInputSchemas as unknown as Readonly<
		Record<keyof EmploymentheroEndpointInputs, z.ZodType>
	>;

export const EmploymentheroEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	employmentheroOutputSchemas as unknown as Readonly<
		Record<keyof EmploymentheroEndpointOutputs, z.ZodType>
	>;
