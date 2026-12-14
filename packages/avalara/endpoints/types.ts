import type { z } from 'zod';
import { avalaraInputSchemas, avalaraOutputSchemas } from './openapi-schema';
import type {
	AvalaraOperationInputs,
	AvalaraOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`accounts.audit`, `accounts.deleteLicenseKey`).

export type AvalaraEndpointInputs = AvalaraOperationInputs;
export type AvalaraEndpointOutputs = AvalaraOperationOutputs;

export type {
	AvalaraJsonValue,
	AvalaraOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AvalaraEndpointInputSchemas =
	avalaraInputSchemas as unknown as Readonly<
		Record<keyof AvalaraEndpointInputs, z.ZodType>
	>;

export const AvalaraEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	avalaraOutputSchemas as unknown as Readonly<
		Record<keyof AvalaraEndpointOutputs, z.ZodType>
	>;
