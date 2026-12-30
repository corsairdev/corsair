import type { z } from 'zod';
import {
	theirstackInputSchemas,
	theirstackOutputSchemas,
} from './openapi-schema';
import type {
	TheirstackOperationInputs,
	TheirstackOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type TheirstackEndpointInputs = TheirstackOperationInputs;
export type TheirstackEndpointOutputs = TheirstackOperationOutputs;

export type {
	TheirstackJsonValue,
	TheirstackOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const TheirstackEndpointInputSchemas =
	theirstackInputSchemas as unknown as Readonly<
		Record<keyof TheirstackEndpointInputs, z.ZodType>
	>;

export const TheirstackEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	theirstackOutputSchemas as unknown as Readonly<
		Record<keyof TheirstackEndpointOutputs, z.ZodType>
	>;
