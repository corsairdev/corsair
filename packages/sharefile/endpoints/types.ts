import type { z } from 'zod';
import {
	sharefileInputSchemas,
	sharefileOutputSchemas,
} from './openapi-schema';
import type {
	SharefileOperationInputs,
	SharefileOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type SharefileEndpointInputs = SharefileOperationInputs;
export type SharefileEndpointOutputs = SharefileOperationOutputs;

export type {
	SharefileJsonValue,
	SharefileOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SharefileEndpointInputSchemas =
	sharefileInputSchemas as unknown as Readonly<
		Record<keyof SharefileEndpointInputs, z.ZodType>
	>;

export const SharefileEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	sharefileOutputSchemas as unknown as Readonly<
		Record<keyof SharefileEndpointOutputs, z.ZodType>
	>;
