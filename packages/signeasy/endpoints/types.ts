import type { z } from 'zod';
import { signeasyInputSchemas, signeasyOutputSchemas } from './openapi-schema';
import type {
	SigneasyOperationInputs,
	SigneasyOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type SigneasyEndpointInputs = SigneasyOperationInputs;
export type SigneasyEndpointOutputs = SigneasyOperationOutputs;

export type {
	SigneasyJsonValue,
	SigneasyOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const SigneasyEndpointInputSchemas =
	signeasyInputSchemas as unknown as Readonly<
		Record<keyof SigneasyEndpointInputs, z.ZodType>
	>;

export const SigneasyEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	signeasyOutputSchemas as unknown as Readonly<
		Record<keyof SigneasyEndpointOutputs, z.ZodType>
	>;
