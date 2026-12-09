import type { z } from 'zod';
import { pumbleInputSchemas, pumbleOutputSchemas } from './openapi-schema';
import type {
	PumbleOperationInputs,
	PumbleOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`channels.addUsers`, `channels.create`).

export type PumbleEndpointInputs = PumbleOperationInputs;
export type PumbleEndpointOutputs = PumbleOperationOutputs;

export type {
	PumbleJsonValue,
	PumbleOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const PumbleEndpointInputSchemas =
	pumbleInputSchemas as unknown as Readonly<
		Record<keyof PumbleEndpointInputs, z.ZodType>
	>;

export const PumbleEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	pumbleOutputSchemas as unknown as Readonly<
		Record<keyof PumbleEndpointOutputs, z.ZodType>
	>;
