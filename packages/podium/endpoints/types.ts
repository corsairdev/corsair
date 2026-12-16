import type { z } from 'zod';
import { podiumInputSchemas, podiumOutputSchemas } from './openapi-schema';
import type {
	PodiumOperationInputs,
	PodiumOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`appointments.get.create`, `invoices.list`).

export type PodiumEndpointInputs = PodiumOperationInputs;
export type PodiumEndpointOutputs = PodiumOperationOutputs;

export type {
	PodiumJsonValue,
	PodiumOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PodiumEndpointInputSchemas =
	podiumInputSchemas as unknown as Readonly<
		Record<keyof PodiumEndpointInputs, z.ZodType>
	>;

export const PodiumEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	podiumOutputSchemas as unknown as Readonly<
		Record<keyof PodiumEndpointOutputs, z.ZodType>
	>;
