import type { z } from 'zod';
import {
	companycamInputSchemas,
	companycamOutputSchemas,
} from './openapi-schema';
import type {
	CompanyCamOperationInputs,
	CompanyCamOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`boardProjects.move.create`, `invoices.list`).

export type CompanyCamEndpointInputs = CompanyCamOperationInputs;
export type CompanyCamEndpointOutputs = CompanyCamOperationOutputs;

export type {
	CompanyCamJsonValue,
	CompanyCamOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CompanyCamEndpointInputSchemas =
	companycamInputSchemas as unknown as Readonly<
		Record<keyof CompanyCamEndpointInputs, z.ZodType>
	>;

export const CompanyCamEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	companycamOutputSchemas as unknown as Readonly<
		Record<keyof CompanyCamEndpointOutputs, z.ZodType>
	>;
