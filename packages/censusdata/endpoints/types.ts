import type { z } from 'zod';
import {
	censusdataInputSchemas,
	censusdataOutputSchemas,
} from './openapi-schema';
import type {
	CensusDataOperationInputs,
	CensusDataOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`documentation.getSkill.create`, `invoices.list`).

export type CensusDataEndpointInputs = CensusDataOperationInputs;
export type CensusDataEndpointOutputs = CensusDataOperationOutputs;

export type {
	CensusDataJsonValue,
	CensusDataOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CensusDataEndpointInputSchemas =
	censusdataInputSchemas as unknown as Readonly<
		Record<keyof CensusDataEndpointInputs, z.ZodType>
	>;

export const CensusDataEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	censusdataOutputSchemas as unknown as Readonly<
		Record<keyof CensusDataEndpointOutputs, z.ZodType>
	>;
