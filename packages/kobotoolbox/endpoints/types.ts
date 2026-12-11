import type { z } from 'zod';
import {
	kobotoolboxInputSchemas,
	kobotoolboxOutputSchemas,
} from './openapi-schema';
import type {
	KoboToolboxOperationInputs,
	KoboToolboxOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`assets.delete.create`, `invoices.list`).

export type KoboToolboxEndpointInputs = KoboToolboxOperationInputs;
export type KoboToolboxEndpointOutputs = KoboToolboxOperationOutputs;

export type {
	KoboToolboxJsonValue,
	KoboToolboxOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const KoboToolboxEndpointInputSchemas =
	kobotoolboxInputSchemas as unknown as Readonly<
		Record<keyof KoboToolboxEndpointInputs, z.ZodType>
	>;

export const KoboToolboxEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	kobotoolboxOutputSchemas as unknown as Readonly<
		Record<keyof KoboToolboxEndpointOutputs, z.ZodType>
	>;
