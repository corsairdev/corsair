import type { z } from 'zod';
import {
	saucelabsInputSchemas,
	saucelabsOutputSchemas,
} from './openapi-schema';
import type {
	SauceLabsOperationInputs,
	SauceLabsOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`teams.create`, `teams.list`).

export type SauceLabsEndpointInputs = SauceLabsOperationInputs;
export type SauceLabsEndpointOutputs = SauceLabsOperationOutputs;

export type {
	SauceLabsJsonValue,
	SauceLabsOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SauceLabsEndpointInputSchemas =
	saucelabsInputSchemas as unknown as Readonly<
		Record<keyof SauceLabsEndpointInputs, z.ZodType>
	>;

export const SauceLabsEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	saucelabsOutputSchemas as unknown as Readonly<
		Record<keyof SauceLabsEndpointOutputs, z.ZodType>
	>;
