import type { z } from 'zod';
import {
	freshsalesInputSchemas,
	freshsalesOutputSchemas,
} from './openapi-schema';
import type {
	FreshsalesOperationInputs,
	FreshsalesOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type FreshsalesEndpointInputs = FreshsalesOperationInputs;
export type FreshsalesEndpointOutputs = FreshsalesOperationOutputs;

export type {
	FreshsalesJsonValue,
	FreshsalesOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const FreshsalesEndpointInputSchemas =
	freshsalesInputSchemas as unknown as Readonly<
		Record<keyof FreshsalesEndpointInputs, z.ZodType>
	>;

export const FreshsalesEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	freshsalesOutputSchemas as unknown as Readonly<
		Record<keyof FreshsalesEndpointOutputs, z.ZodType>
	>;
