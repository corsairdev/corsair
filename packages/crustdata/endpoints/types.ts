import type { z } from 'zod';
import {
	crustdataInputSchemas,
	crustdataOutputSchemas,
} from './openapi-schema';
import type {
	CrustdataOperationInputs,
	CrustdataOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CrustdataEndpointInputs = CrustdataOperationInputs;
export type CrustdataEndpointOutputs = CrustdataOperationOutputs;

export type {
	CrustdataJsonValue,
	CrustdataOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CrustdataEndpointInputSchemas =
	crustdataInputSchemas as unknown as Readonly<
		Record<keyof CrustdataEndpointInputs, z.ZodType>
	>;

export const CrustdataEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	crustdataOutputSchemas as unknown as Readonly<
		Record<keyof CrustdataEndpointOutputs, z.ZodType>
	>;
