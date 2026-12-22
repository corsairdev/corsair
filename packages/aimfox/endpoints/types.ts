import type { z } from 'zod';
import { aimfoxInputSchemas, aimfoxOutputSchemas } from './openapi-schema';
import type {
	AimfoxOperationInputs,
	AimfoxOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.downloadFile.create`, `invoices.list`).

export type AimfoxEndpointInputs = AimfoxOperationInputs;
export type AimfoxEndpointOutputs = AimfoxOperationOutputs;

export type {
	AimfoxJsonValue,
	AimfoxOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AimfoxEndpointInputSchemas =
	aimfoxInputSchemas as unknown as Readonly<
		Record<keyof AimfoxEndpointInputs, z.ZodType>
	>;

export const AimfoxEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	aimfoxOutputSchemas as unknown as Readonly<
		Record<keyof AimfoxEndpointOutputs, z.ZodType>
	>;
