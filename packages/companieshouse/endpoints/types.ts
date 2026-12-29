import type { z } from 'zod';
import {
	companieshouseInputSchemas,
	companieshouseOutputSchemas,
} from './openapi-schema';
import type {
	CompaniesHouseOperationInputs,
	CompaniesHouseOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type CompaniesHouseEndpointInputs = CompaniesHouseOperationInputs;
export type CompaniesHouseEndpointOutputs = CompaniesHouseOperationOutputs;

export type {
	CompaniesHouseJsonValue,
	CompaniesHouseOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const CompaniesHouseEndpointInputSchemas =
	companieshouseInputSchemas as unknown as Readonly<
		Record<keyof CompaniesHouseEndpointInputs, z.ZodType>
	>;

export const CompaniesHouseEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	companieshouseOutputSchemas as unknown as Readonly<
		Record<keyof CompaniesHouseEndpointOutputs, z.ZodType>
	>;
