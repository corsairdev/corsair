import type { z } from 'zod';
import { olostepInputSchemas, olostepOutputSchemas } from './openapi-schema';
import type {
	OlostepOperationInputs,
	OlostepOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`projects.tasks.create`, `invoices.list`).

export type OlostepEndpointInputs = OlostepOperationInputs;
export type OlostepEndpointOutputs = OlostepOperationOutputs;

export type {
	OlostepJsonValue,
	OlostepOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const OlostepEndpointInputSchemas =
	olostepInputSchemas as unknown as Readonly<
		Record<keyof OlostepEndpointInputs, z.ZodType>
	>;

export const OlostepEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	olostepOutputSchemas as unknown as Readonly<
		Record<keyof OlostepEndpointOutputs, z.ZodType>
	>;
