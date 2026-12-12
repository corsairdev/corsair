import type { z } from 'zod';
import {
	leadoceanInputSchemas,
	leadoceanOutputSchemas,
} from './openapi-schema';
import type {
	LeadoceanOperationInputs,
	LeadoceanOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`companies.listPeople.create`, `invoices.list`).

export type LeadoceanEndpointInputs = LeadoceanOperationInputs;
export type LeadoceanEndpointOutputs = LeadoceanOperationOutputs;

export type {
	LeadoceanJsonValue,
	LeadoceanOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const LeadoceanEndpointInputSchemas =
	leadoceanInputSchemas as unknown as Readonly<
		Record<keyof LeadoceanEndpointInputs, z.ZodType>
	>;

export const LeadoceanEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	leadoceanOutputSchemas as unknown as Readonly<
		Record<keyof LeadoceanEndpointOutputs, z.ZodType>
	>;
