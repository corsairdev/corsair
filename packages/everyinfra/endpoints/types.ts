import type { z } from 'zod';
import {
	everyinfraInputSchemas,
	everyinfraOutputSchemas,
} from './openapi-schema';
import type {
	EveryinfraOperationInputs,
	EveryinfraOperationOutputs,
} from './operation-types';

// Inputs and outputs keyed by their Everyinfra operation name.

export type EveryinfraEndpointInputs = EveryinfraOperationInputs;
export type EveryinfraEndpointOutputs = EveryinfraOperationOutputs;

export type {
	EveryinfraJsonValue,
	EveryinfraOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EveryinfraEndpointInputSchemas =
	everyinfraInputSchemas as unknown as Readonly<
		Record<keyof EveryinfraEndpointInputs, z.ZodType>
	>;

export const EveryinfraEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	everyinfraOutputSchemas as unknown as Readonly<
		Record<keyof EveryinfraEndpointOutputs, z.ZodType>
	>;
