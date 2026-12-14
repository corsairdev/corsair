import type { z } from 'zod';
import {
	businesscentralInputSchemas,
	businesscentralOutputSchemas,
} from './openapi-schema';
import type {
	BusinessCentralOperationInputs,
	BusinessCentralOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type BusinessCentralEndpointInputs = BusinessCentralOperationInputs;
export type BusinessCentralEndpointOutputs = BusinessCentralOperationOutputs;

export type {
	BusinessCentralJsonValue,
	BusinessCentralOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const BusinessCentralEndpointInputSchemas =
	businesscentralInputSchemas as unknown as Readonly<
		Record<keyof BusinessCentralEndpointInputs, z.ZodType>
	>;

export const BusinessCentralEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	businesscentralOutputSchemas as unknown as Readonly<
		Record<keyof BusinessCentralEndpointOutputs, z.ZodType>
	>;
