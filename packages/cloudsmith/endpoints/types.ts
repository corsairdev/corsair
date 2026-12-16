import type { z } from 'zod';
import {
	cloudsmithInputSchemas,
	cloudsmithOutputSchemas,
} from './openapi-schema';
import type {
	CloudsmithOperationInputs,
	CloudsmithOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`repos.create`, `repos.list`).

export type CloudsmithEndpointInputs = CloudsmithOperationInputs;
export type CloudsmithEndpointOutputs = CloudsmithOperationOutputs;

export type {
	CloudsmithJsonValue,
	CloudsmithOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CloudsmithEndpointInputSchemas =
	cloudsmithInputSchemas as unknown as Readonly<
		Record<keyof CloudsmithEndpointInputs, z.ZodType>
	>;

export const CloudsmithEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	cloudsmithOutputSchemas as unknown as Readonly<
		Record<keyof CloudsmithEndpointOutputs, z.ZodType>
	>;
