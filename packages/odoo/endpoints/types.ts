import type { z } from 'zod';
import { odooInputSchemas, odooOutputSchemas } from './openapi-schema';
import type {
	OdooOperationInputs,
	OdooOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`activities.count.create`, `invoices.list`).

export type OdooEndpointInputs = OdooOperationInputs;
export type OdooEndpointOutputs = OdooOperationOutputs;

export type {
	OdooJsonValue,
	OdooOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const OdooEndpointInputSchemas = odooInputSchemas as unknown as Readonly<
	Record<keyof OdooEndpointInputs, z.ZodType>
>;

export const OdooEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	odooOutputSchemas as unknown as Readonly<
		Record<keyof OdooEndpointOutputs, z.ZodType>
	>;
