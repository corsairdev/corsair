import type { z } from 'zod';
import { donatelyInputSchemas, donatelyOutputSchemas } from './openapi-schema';
import type {
	DonatelyOperationInputs,
	DonatelyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.get.create`, `invoices.list`).

export type DonatelyEndpointInputs = DonatelyOperationInputs;
export type DonatelyEndpointOutputs = DonatelyOperationOutputs;

export type {
	DonatelyJsonValue,
	DonatelyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DonatelyEndpointInputSchemas =
	donatelyInputSchemas as unknown as Readonly<
		Record<keyof DonatelyEndpointInputs, z.ZodType>
	>;

export const DonatelyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	donatelyOutputSchemas as unknown as Readonly<
		Record<keyof DonatelyEndpointOutputs, z.ZodType>
	>;
