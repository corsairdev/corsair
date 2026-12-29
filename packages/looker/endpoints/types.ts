import type { z } from 'zod';
import { lookerInputSchemas, lookerOutputSchemas } from './openapi-schema';
import type {
	LookerOperationInputs,
	LookerOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type LookerEndpointInputs = LookerOperationInputs;
export type LookerEndpointOutputs = LookerOperationOutputs;

export type {
	LookerJsonValue,
	LookerOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LookerEndpointInputSchemas =
	lookerInputSchemas as unknown as Readonly<
		Record<keyof LookerEndpointInputs, z.ZodType>
	>;

export const LookerEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	lookerOutputSchemas as unknown as Readonly<
		Record<keyof LookerEndpointOutputs, z.ZodType>
	>;
