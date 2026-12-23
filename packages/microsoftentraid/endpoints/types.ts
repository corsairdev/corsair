import type { z } from 'zod';
import {
	microsoftentraidInputSchemas,
	microsoftentraidOutputSchemas,
} from './openapi-schema';
import type {
	MicrosoftEntraIdOperationInputs,
	MicrosoftEntraIdOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type MicrosoftEntraIdEndpointInputs = MicrosoftEntraIdOperationInputs;
export type MicrosoftEntraIdEndpointOutputs = MicrosoftEntraIdOperationOutputs;

export type {
	MicrosoftEntraIdJsonValue,
	MicrosoftEntraIdOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const MicrosoftEntraIdEndpointInputSchemas =
	microsoftentraidInputSchemas as unknown as Readonly<
		Record<keyof MicrosoftEntraIdEndpointInputs, z.ZodType>
	>;

export const MicrosoftEntraIdEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	microsoftentraidOutputSchemas as unknown as Readonly<
		Record<keyof MicrosoftEntraIdEndpointOutputs, z.ZodType>
	>;
