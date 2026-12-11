import type { z } from 'zod';
import {
	millionverifierInputSchemas,
	millionverifierOutputSchemas,
} from './openapi-schema';
import type {
	MillionVerifierOperationInputs,
	MillionVerifierOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getCredits`, `files.upload`).

export type MillionVerifierEndpointInputs = MillionVerifierOperationInputs;
export type MillionVerifierEndpointOutputs = MillionVerifierOperationOutputs;

export type {
	MillionVerifierJsonValue,
	MillionVerifierOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MillionVerifierEndpointInputSchemas =
	millionverifierInputSchemas as unknown as Readonly<
		Record<keyof MillionVerifierEndpointInputs, z.ZodType>
	>;

export const MillionVerifierEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	millionverifierOutputSchemas as unknown as Readonly<
		Record<keyof MillionVerifierEndpointOutputs, z.ZodType>
	>;
