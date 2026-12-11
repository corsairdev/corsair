import type { z } from 'zod';
import { pingoneInputSchemas, pingoneOutputSchemas } from './openapi-schema';
import type {
	PingOneOperationInputs,
	PingOneOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`groups.create`, `groups.list`).

export type PingOneEndpointInputs = PingOneOperationInputs;
export type PingOneEndpointOutputs = PingOneOperationOutputs;

export type {
	PingOneJsonValue,
	PingOneOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PingOneEndpointInputSchemas =
	pingoneInputSchemas as unknown as Readonly<
		Record<keyof PingOneEndpointInputs, z.ZodType>
	>;

export const PingOneEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pingoneOutputSchemas as unknown as Readonly<
		Record<keyof PingOneEndpointOutputs, z.ZodType>
	>;
