import type { z } from 'zod';
import {
	censusbureauInputSchemas,
	censusbureauOutputSchemas,
} from './openapi-schema';
import type {
	CensusbureauOperationInputs,
	CensusbureauOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CensusbureauEndpointInputs = CensusbureauOperationInputs;
export type CensusbureauEndpointOutputs = CensusbureauOperationOutputs;

export type {
	CensusbureauJsonValue,
	CensusbureauOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CensusbureauEndpointInputSchemas =
	censusbureauInputSchemas as unknown as Readonly<
		Record<keyof CensusbureauEndpointInputs, z.ZodType>
	>;

export const CensusbureauEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	censusbureauOutputSchemas as unknown as Readonly<
		Record<keyof CensusbureauEndpointOutputs, z.ZodType>
	>;
