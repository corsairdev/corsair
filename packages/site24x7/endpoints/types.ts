import type { z } from 'zod';
import { site24x7InputSchemas, site24x7OutputSchemas } from './openapi-schema';
import type {
	Site24x7OperationInputs,
	Site24x7OperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (for example, `monitors.list`).

export type Site24x7EndpointInputs = Site24x7OperationInputs;
export type Site24x7EndpointOutputs = Site24x7OperationOutputs;

export type {
	Site24x7JsonValue,
	Site24x7OperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const Site24x7EndpointInputSchemas =
	site24x7InputSchemas as unknown as Readonly<
		Record<keyof Site24x7EndpointInputs, z.ZodType>
	>;

export const Site24x7EndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	site24x7OutputSchemas as unknown as Readonly<
		Record<keyof Site24x7EndpointOutputs, z.ZodType>
	>;
