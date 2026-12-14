import type { z } from 'zod';
import {
	datalegionInputSchemas,
	datalegionOutputSchemas,
} from './openapi-schema';
import type {
	DatalegionOperationInputs,
	DatalegionOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`companies.bulkEnrich.create`, `invoices.list`).

export type DatalegionEndpointInputs = DatalegionOperationInputs;
export type DatalegionEndpointOutputs = DatalegionOperationOutputs;

export type {
	DatalegionJsonValue,
	DatalegionOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DatalegionEndpointInputSchemas =
	datalegionInputSchemas as unknown as Readonly<
		Record<keyof DatalegionEndpointInputs, z.ZodType>
	>;

export const DatalegionEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	datalegionOutputSchemas as unknown as Readonly<
		Record<keyof DatalegionEndpointOutputs, z.ZodType>
	>;
