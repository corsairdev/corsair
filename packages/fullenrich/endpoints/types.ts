import type { z } from 'zod';
import {
	fullenrichInputSchemas,
	fullenrichOutputSchemas,
} from './openapi-schema';
import type {
	FullEnrichOperationInputs,
	FullEnrichOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.getCredits`, `subAccounts.update`).

export type FullEnrichEndpointInputs = FullEnrichOperationInputs;
export type FullEnrichEndpointOutputs = FullEnrichOperationOutputs;

export type {
	FullEnrichJsonValue,
	FullEnrichOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FullEnrichEndpointInputSchemas =
	fullenrichInputSchemas as unknown as Readonly<
		Record<keyof FullEnrichEndpointInputs, z.ZodType>
	>;

export const FullEnrichEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	fullenrichOutputSchemas as unknown as Readonly<
		Record<keyof FullEnrichEndpointOutputs, z.ZodType>
	>;
