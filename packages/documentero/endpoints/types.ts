import type { z } from 'zod';
import {
	documenteroInputSchemas,
	documenteroOutputSchemas,
} from './openapi-schema';
import type {
	DocumenteroOperationInputs,
	DocumenteroOperationOutputs,
} from './operation-types';

// Inputs and outputs of every operation, keyed by its Corsair name
// (`account.get.create`, `invoices.list`).

export type DocumenteroEndpointInputs = DocumenteroOperationInputs;
export type DocumenteroEndpointOutputs = DocumenteroOperationOutputs;

export type {
	DocumenteroJsonValue,
	DocumenteroOperationId,
} from './operation-types';

/**
 * Every operation's zod schemas by id. Each key is a getter that builds its
 * schema on first read; see endpoints/openapi-schema.ts.
 */
// `unknown` is necessary in the two casts below: TypeScript can't see the
// getters Object.defineProperty adds. schema.test.ts checks every id is present.
export const DocumenteroEndpointInputSchemas =
	documenteroInputSchemas as unknown as Readonly<
		Record<keyof DocumenteroEndpointInputs, z.ZodType>
	>;

export const DocumenteroEndpointOutputSchemas =
	// `unknown` because TypeScript can't see the getters Object.defineProperty adds (see above).
	documenteroOutputSchemas as unknown as Readonly<
		Record<keyof DocumenteroEndpointOutputs, z.ZodType>
	>;
