import type { z } from 'zod';
import { anrokInputSchemas, anrokOutputSchemas } from './openapi-schema';
import type {
	AnrokOperationInputs,
	AnrokOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`certificates.archive.create`, `invoices.list`).

export type AnrokEndpointInputs = AnrokOperationInputs;
export type AnrokEndpointOutputs = AnrokOperationOutputs;

export type {
	AnrokJsonValue,
	AnrokOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const AnrokEndpointInputSchemas =
	anrokInputSchemas as unknown as Readonly<
		Record<keyof AnrokEndpointInputs, z.ZodType>
	>;

export const AnrokEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	anrokOutputSchemas as unknown as Readonly<
		Record<keyof AnrokEndpointOutputs, z.ZodType>
	>;
