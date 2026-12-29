import type { z } from 'zod';
import {
	bingwebmasterInputSchemas,
	bingwebmasterOutputSchemas,
} from './openapi-schema';
import type {
	BingwebmasterOperationInputs,
	BingwebmasterOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type BingwebmasterEndpointInputs = BingwebmasterOperationInputs;
export type BingwebmasterEndpointOutputs = BingwebmasterOperationOutputs;

export type {
	BingwebmasterJsonValue,
	BingwebmasterOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BingwebmasterEndpointInputSchemas =
	bingwebmasterInputSchemas as unknown as Readonly<
		Record<keyof BingwebmasterEndpointInputs, z.ZodType>
	>;

export const BingwebmasterEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	bingwebmasterOutputSchemas as unknown as Readonly<
		Record<keyof BingwebmasterEndpointOutputs, z.ZodType>
	>;
