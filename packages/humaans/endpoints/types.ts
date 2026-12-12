import type { z } from 'zod';
import { humaansInputSchemas, humaansOutputSchemas } from './openapi-schema';
import type {
	HumaansOperationInputs,
	HumaansOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`bankAccounts.delete.create`, `invoices.list`).

export type HumaansEndpointInputs = HumaansOperationInputs;
export type HumaansEndpointOutputs = HumaansOperationOutputs;

export type {
	HumaansJsonValue,
	HumaansOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const HumaansEndpointInputSchemas =
	humaansInputSchemas as unknown as Readonly<
		Record<keyof HumaansEndpointInputs, z.ZodType>
	>;

export const HumaansEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	humaansOutputSchemas as unknown as Readonly<
		Record<keyof HumaansEndpointOutputs, z.ZodType>
	>;
