import type { z } from 'zod';
import {
	anymailfinderInputSchemas,
	anymailfinderOutputSchemas,
} from './openapi-schema';
import type {
	AnymailFinderOperationInputs,
	AnymailFinderOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getCredits`, `geoLeads.get`).

export type AnymailFinderEndpointInputs = AnymailFinderOperationInputs;
export type AnymailFinderEndpointOutputs = AnymailFinderOperationOutputs;

export type {
	AnymailFinderJsonValue,
	AnymailFinderOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AnymailFinderEndpointInputSchemas =
	anymailfinderInputSchemas as unknown as Readonly<
		Record<keyof AnymailFinderEndpointInputs, z.ZodType>
	>;

export const AnymailFinderEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	anymailfinderOutputSchemas as unknown as Readonly<
		Record<keyof AnymailFinderEndpointOutputs, z.ZodType>
	>;
