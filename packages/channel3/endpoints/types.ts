import type { z } from 'zod';
import { channel3InputSchemas, channel3OutputSchemas } from './openapi-schema';
import type {
	Channel3OperationInputs,
	Channel3OperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`brands.get.create`, `invoices.list`).

export type Channel3EndpointInputs = Channel3OperationInputs;
export type Channel3EndpointOutputs = Channel3OperationOutputs;

export type {
	Channel3JsonValue,
	Channel3OperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const Channel3EndpointInputSchemas =
	channel3InputSchemas as unknown as Readonly<
		Record<keyof Channel3EndpointInputs, z.ZodType>
	>;

export const Channel3EndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	channel3OutputSchemas as unknown as Readonly<
		Record<keyof Channel3EndpointOutputs, z.ZodType>
	>;
