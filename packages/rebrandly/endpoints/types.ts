import type { z } from 'zod';
import {
	rebrandlyInputSchemas,
	rebrandlyOutputSchemas,
} from './openapi-schema';
import type {
	RebrandlyOperationInputs,
	RebrandlyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.countAppKeys`, `account.get`).

export type RebrandlyEndpointInputs = RebrandlyOperationInputs;
export type RebrandlyEndpointOutputs = RebrandlyOperationOutputs;

export type {
	RebrandlyJsonValue,
	RebrandlyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const RebrandlyEndpointInputSchemas =
	rebrandlyInputSchemas as unknown as Readonly<
		Record<keyof RebrandlyEndpointInputs, z.ZodType>
	>;

export const RebrandlyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	rebrandlyOutputSchemas as unknown as Readonly<
		Record<keyof RebrandlyEndpointOutputs, z.ZodType>
	>;
