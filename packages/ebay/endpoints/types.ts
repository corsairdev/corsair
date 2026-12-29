import type { z } from 'zod';
import { ebayInputSchemas, ebayOutputSchemas } from './openapi-schema';
import type {
	EbayOperationInputs,
	EbayOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type EbayEndpointInputs = EbayOperationInputs;
export type EbayEndpointOutputs = EbayOperationOutputs;

export type {
	EbayJsonValue,
	EbayOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const EbayEndpointInputSchemas = ebayInputSchemas as unknown as Readonly<
	Record<keyof EbayEndpointInputs, z.ZodType>
>;

export const EbayEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	ebayOutputSchemas as unknown as Readonly<
		Record<keyof EbayEndpointOutputs, z.ZodType>
	>;
