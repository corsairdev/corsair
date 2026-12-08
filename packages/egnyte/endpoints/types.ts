import type { z } from 'zod';
import { egnyteInputSchemas, egnyteOutputSchemas } from './openapi-schema';
import type {
	EgnyteOperationInputs,
	EgnyteOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type EgnyteEndpointInputs = EgnyteOperationInputs;
export type EgnyteEndpointOutputs = EgnyteOperationOutputs;

export type {
	EgnyteJsonValue,
	EgnyteOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EgnyteEndpointInputSchemas =
	egnyteInputSchemas as unknown as Readonly<
		Record<keyof EgnyteEndpointInputs, z.ZodType>
	>;

export const EgnyteEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	egnyteOutputSchemas as unknown as Readonly<
		Record<keyof EgnyteEndpointOutputs, z.ZodType>
	>;
