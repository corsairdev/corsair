import type { z } from 'zod';
import { reloadlyInputSchemas, reloadlyOutputSchemas } from './openapi-schema';
import type {
	ReloadlyOperationInputs,
	ReloadlyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`airtime.detectOperator.create`, `invoices.list`).

export type ReloadlyEndpointInputs = ReloadlyOperationInputs;
export type ReloadlyEndpointOutputs = ReloadlyOperationOutputs;

export type {
	ReloadlyJsonValue,
	ReloadlyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const ReloadlyEndpointInputSchemas =
	reloadlyInputSchemas as unknown as Readonly<
		Record<keyof ReloadlyEndpointInputs, z.ZodType>
	>;

export const ReloadlyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	reloadlyOutputSchemas as unknown as Readonly<
		Record<keyof ReloadlyEndpointOutputs, z.ZodType>
	>;
