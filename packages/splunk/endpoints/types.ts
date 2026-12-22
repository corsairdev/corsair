import type { z } from 'zod';
import { splunkInputSchemas, splunkOutputSchemas } from './openapi-schema';
import type {
	SplunkOperationInputs,
	SplunkOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type SplunkEndpointInputs = SplunkOperationInputs;
export type SplunkEndpointOutputs = SplunkOperationOutputs;

export type {
	SplunkJsonValue,
	SplunkOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SplunkEndpointInputSchemas =
	splunkInputSchemas as unknown as Readonly<
		Record<keyof SplunkEndpointInputs, z.ZodType>
	>;

export const SplunkEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	splunkOutputSchemas as unknown as Readonly<
		Record<keyof SplunkEndpointOutputs, z.ZodType>
	>;
